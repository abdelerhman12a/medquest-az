'use client'
// Loads the optional Mixamo character for a sex (a GLB) once, in the browser only. Any failure
// resolves to null, and the caller keeps the procedural body. Framing, skin and breathing helpers
// live in characterPose.js, which this file uses.
import { useEffect, useState } from 'react'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { CHARACTER_SOURCES } from './characterSource.js'
import { frameCharacter, prepareCharacter } from './characterPose.js'
import { dataTexturePlugin, giveFallbackColours } from './characterTextures.js'

const cache = {}

function base64ToBuffer(b64) {
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return bytes.buffer
}

function readScene(gltf, sex) {
  return prepareCharacter(frameCharacter(giveFallbackColours(gltf.scene, sex)))
}

// Any problem while reading the scene means no character (null), so the procedural body stays.
function readSceneSafely(gltf, sex) {
  try {
    return readScene(gltf, sex)
  } catch {
    return null
  }
}

function makeLoader() {
  const loader = new GLTFLoader()
  loader.setMeshoptDecoder(MeshoptDecoder)
  loader.register(parser => dataTexturePlugin(parser))
  return loader
}

// Resolves to the framed character for 'male' or 'female', or null when there is none or it
// cannot be read.
export function loadCharacter(sex) {
  const key = sex === 'female' ? 'female' : 'male'
  if (cache[key]) return cache[key]
  const { url, base64 } = CHARACTER_SOURCES[key] || {}
  cache[key] = new Promise(resolve => {
    try {
      if (base64) {
        makeLoader().parse(base64ToBuffer(base64), '', g => resolve(readSceneSafely(g, key)), () => resolve(null))
      } else if (url && typeof window !== 'undefined') {
        makeLoader().load(url, g => resolve(readSceneSafely(g, key)), undefined, () => resolve(null))
      } else {
        resolve(null)
      }
    } catch {
      resolve(null)
    }
  })
  return cache[key]
}

// Gives the loaded character for the sex, or null until it is ready (or when there is none).
export function useCharacter(enabled, sex) {
  const [character, setCharacter] = useState(null)
  useEffect(() => {
    if (!enabled) return undefined
    let alive = true
    loadCharacter(sex).then(obj => { if (alive) setCharacter(obj) })
    return () => { alive = false }
  }, [enabled, sex])
  return character
}
