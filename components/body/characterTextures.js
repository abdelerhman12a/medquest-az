'use client'
// Texture loading for the optional Mixamo characters (see loadCharacter.js). GLTFLoader reads an
// embedded image through a blob: URL and fetch() on Chrome. A page policy that blocks those leaves
// every texture empty, and the character turns to plain light-grey clay (this happened on a phone).
// So each embedded image is decoded here from a data: URL into an <img> instead. Only if that fails
// does the loader's own path get a second try. If a material still has no texture, it gets a plain
// colour for its mesh (skin, hair, top, trousers, shoes), so it never shows as clay.
import {
  Texture, LinearFilter, LinearMipmapLinearFilter, NearestFilter, NearestMipmapNearestFilter,
  LinearMipmapNearestFilter, NearestMipmapLinearFilter, RepeatWrapping, ClampToEdgeWrapping,
  MirroredRepeatWrapping,
} from 'three'

const WEBGL_FILTERS = {
  9728: NearestFilter,
  9729: LinearFilter,
  9984: NearestMipmapNearestFilter,
  9985: LinearMipmapNearestFilter,
  9986: NearestMipmapLinearFilter,
  9987: LinearMipmapLinearFilter,
}
const WEBGL_WRAPPINGS = { 33071: ClampToEdgeWrapping, 33648: MirroredRepeatWrapping, 10497: RepeatWrapping }
const DECODE_TIMEOUT_MS = 15000

// The bytes of an image, as a data: URL. Built in chunks so long images do not overflow the stack.
function toDataUrl(bytes, mime) {
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000))
  return `data:${mime};base64,${btoa(bin)}`
}

function sniffMime(bytes, fallback) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return 'image/jpeg'
  if (bytes[0] === 0x89 && bytes[1] === 0x50) return 'image/png'
  if (bytes[0] === 0x52 && bytes[1] === 0x49) return 'image/webp'
  return fallback || 'image/jpeg'
}

// Decodes a data: URL into an <img>. Resolves to the image, or rejects on error or timeout.
function decodeImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const timer = setTimeout(() => reject(new Error('image timeout')), DECODE_TIMEOUT_MS)
    img.onload = () => { clearTimeout(timer); resolve(img) }
    img.onerror = () => { clearTimeout(timer); reject(new Error('image error')) }
    img.src = url
  })
}

// A plugin for GLTFLoader: it supplies the texture for each embedded image. It returns null when
// the image is not embedded, so the loader does its usual work.
export function dataTexturePlugin(parser) {
  return {
    name: 'medsim-data-image-textures',
    loadTexture(textureIndex) {
      const json = parser.json
      const textureDef = json.textures && json.textures[textureIndex]
      const sourceIndex = textureDef ? textureDef.source : undefined
      const sourceDef = sourceIndex !== undefined ? json.images[sourceIndex] : undefined
      if (!sourceDef || sourceDef.bufferView === undefined || typeof document === 'undefined') return null
      const viaLoader = () => parser.loadTextureImage(textureIndex, sourceIndex, parser.textureLoader)
      return parser.getDependency('bufferView', sourceDef.bufferView)
        .then(buffer => {
          const bytes = new Uint8Array(buffer)
          return decodeImage(toDataUrl(bytes, sniffMime(bytes, sourceDef.mimeType)))
        })
        .then(img => {
          const texture = new Texture(img)
          texture.needsUpdate = true
          texture.flipY = false
          texture.name = textureDef.name || sourceDef.name || ''
          const sampler = (json.samplers || [])[textureDef.sampler] || {}
          texture.magFilter = WEBGL_FILTERS[sampler.magFilter] || LinearFilter
          texture.minFilter = WEBGL_FILTERS[sampler.minFilter] || LinearMipmapLinearFilter
          texture.wrapS = WEBGL_WRAPPINGS[sampler.wrapS] || RepeatWrapping
          texture.wrapT = WEBGL_WRAPPINGS[sampler.wrapT] || RepeatWrapping
          texture.generateMipmaps = texture.minFilter !== NearestFilter && texture.minFilter !== LinearFilter
          parser.associations.set(texture, { textures: textureIndex })
          return texture
        })
        .catch(viaLoader)
    },
  }
}

// Plain colours for meshes whose texture did not load, by mesh name. The first match wins.
const FALLBACK_RULES = [
  [/lash/i, () => '#1d1714'],
  [/eye/i, () => '#4a3426'],
  [/hair/i, sex => (sex === 'female' ? '#2b1f1a' : '#b8925a')],
  [/sock/i, () => '#d9d6d2'],
  [/shoe/i, () => '#2e2b29'],
  [/short|bottom|trouser|pant/i, () => '#5a5f66'],
  [/shirt|top/i, () => '#3d4550'],
  [/body|skin/i, () => '#c08a67'],
]
const FALLBACK_DEFAULT = '#8a8a8a'

export function fallbackColour(meshName, sex) {
  const rule = FALLBACK_RULES.find(([re]) => re.test(meshName || ''))
  return rule ? rule[1](sex) : FALLBACK_DEFAULT
}

// For each mesh material with no texture, gives the mesh its own copy of the material in a plain
// colour from fallbackColour(). Materials that have a texture are left as they are. Returns the object.
export function giveFallbackColours(object3d, sex) {
  object3d.traverse(o => {
    if (!o.isMesh) return
    const list = [].concat(o.material)
    const next = list.map(m => {
      if (!m || m.map) return m
      const c = m.clone()
      c.color.set(fallbackColour(o.name, sex))
      c.name = (m.name || 'material') + '_fallback'
      return c
    })
    o.material = Array.isArray(o.material) ? next : next[0]
  })
  return object3d
}
