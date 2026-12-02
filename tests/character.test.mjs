// Optional Mixamo character on the causal body view: framing, skin split, sign tint, breathing,
// and a guard that the procedural body and CausalBody3D stay loader-free. Run with: npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import * as THREE from 'three'
import { CHARACTER_HEIGHT, CHARACTER_FEET_Y, frameCharacter, prepareCharacter, armsDown, tintSkin, breatheCharacter } from '../components/body/characterPose.js'
import { figureAgeFromText, characterHeightScale, characterMarkerPosition } from '../src/engine/body.js'
import { dataTexturePlugin, fallbackColour, giveFallbackColours } from '../components/body/characterTextures.js'

const here = dirname(fileURLToPath(import.meta.url))
const repoFile = (p) => readFileSync(join(here, '..', p), 'utf8')

// A small stand-in rig: a skin mesh, a clothes mesh sharing nothing with it, and two spine bones.
function rig() {
  const root = new THREE.Group()
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffffff })
  const clothMat = new THREE.MeshStandardMaterial({ color: 0x3366aa })
  const body = new THREE.Mesh(new THREE.BoxGeometry(1, 10, 1), skinMat)
  body.name = 'Shannon_Body'
  body.position.set(3, 12, -2)
  const shirt = new THREE.Mesh(new THREE.BoxGeometry(2, 4, 2), clothMat)
  shirt.name = 'Shannon_Shirt'
  shirt.position.set(3, 12, -2)
  const spine1 = new THREE.Bone(); spine1.name = 'mixamorigSpine1'
  const spine2 = new THREE.Bone(); spine2.name = 'mixamorigSpine2'
  const hips = new THREE.Bone(); hips.name = 'mixamorigHips'
  hips.add(spine1); spine1.add(spine2)
  root.add(body, shirt, hips)
  return { root, body, shirt, skinMat, clothMat, spine1, spine2 }
}

test('framing puts the character at the procedural height and feet line, centred', () => {
  const { root } = rig()
  frameCharacter(root)
  const box = new THREE.Box3().setFromObject(root)
  const size = box.getSize(new THREE.Vector3())
  const c = box.getCenter(new THREE.Vector3())
  assert.ok(Math.abs(size.y - CHARACTER_HEIGHT) < 1e-6, 'height is CHARACTER_HEIGHT')
  assert.ok(Math.abs(box.min.y - CHARACTER_FEET_Y) < 1e-6, 'feet on CHARACTER_FEET_Y')
  assert.ok(Math.abs(c.x) < 1e-6 && Math.abs(c.z) < 1e-6, 'centred on x and z')
})

test('preparing splits the skin material and records the spine bones', () => {
  const { root, body, shirt, skinMat, clothMat } = rig()
  prepareCharacter(root)
  assert.notEqual(body.material, skinMat, 'skin gets its own material')
  assert.equal(shirt.material, clothMat, 'clothes keep the original material')
  assert.equal(root.userData.skinMaterials.length, 1)
  assert.equal(root.userData.spineBones.length, 2)
})

test('the sign tint changes only the skin, and no cues restores the plain skin', () => {
  const { root, body, clothMat } = rig()
  prepareCharacter(root)
  tintSkin(root, [])
  assert.equal(body.material.color.getHex(), new THREE.Color(1, 1, 1).getHex(), 'no cues: plain skin')
  tintSkin(root, ['pallor', 'cyanosis'])
  assert.notEqual(body.material.color.getHex(), new THREE.Color(1, 1, 1).getHex(), 'cues change the skin')
  assert.equal(clothMat.color.getHex(), 0x3366aa, 'clothes colour untouched')
})

test('breathing moves the spine bones and is zero at the start of the cycle', () => {
  const { root, spine1, spine2 } = rig()
  prepareCharacter(root)
  const identity = new THREE.Quaternion()
  breatheCharacter(root, 0, 4)
  assert.ok(spine1.quaternion.angleTo(identity) < 1e-9, 'zero at t = 0')
  breatheCharacter(root, 1, 4)
  assert.ok(Math.abs(spine1.quaternion.angleTo(identity) - 0.02) < 1e-9, 'quarter cycle is the full breath angle')
  assert.ok(Math.abs(spine2.quaternion.angleTo(identity) - 0.02) < 1e-9, 'both spine bones move')
})

test('breathing with no character does nothing and does not throw', () => {
  assert.doesNotThrow(() => breatheCharacter(new THREE.Group(), 1, 4))
  assert.doesNotThrow(() => tintSkin(null, ['pallor']))
})

test('the procedural body and CausalBody3D never load the character file', () => {
  const forbidden = /GLTFLoader|loadCharacter|\/mixamo\/|\.glb/
  assert.doesNotMatch(repoFile('components/CausalBody3D.jsx'), forbidden)
  assert.doesNotMatch(repoFile('components/body/buildBody.js'), forbidden)
})

test('the case view wires the loader, the tint and the breathing in the right places', () => {
  const cases = repoFile('components/CausalCase.jsx')
  assert.match(cases, /useCharacter\(webgl, sexShown\)/)
  assert.match(cases, /const sexShown = swapped \? 'female' : 'male'/, 'Remy is the default for every case; Shannon by switch (round 4)')
  assert.match(cases, /Character: <strong>\{characterName\}<\/strong>/, 'the character name is shown when a character loaded')
  assert.doesNotMatch(cases, /variant\.child\)/, 'children are not kept on the procedural body')
  assert.match(cases, /tintSkin\(character, cues\)/)
  assert.match(cases, /character=\{character\}/)
  assert.match(repoFile('components/CausalBody3D.jsx'), /breatheCharacter\(character, t, breathingPeriod\)/)
})

test('the body loads a male or a female character, children included', () => {
  const src = repoFile('components/body/characterSource.js')
  assert.match(src, /male: \{ url: '\/mixamo\/male\.glb'/)
  assert.match(src, /female: \{ url: '\/mixamo\/female\.glb'/)
  const loader = repoFile('components/body/loadCharacter.js')
  assert.match(loader, /sex === 'female' \? 'female' : 'male'/)
})

test('skin meshes are found by name, including Body1 and a bare Body', () => {
  for (const name of ['Shannon_Body', 'Bryce_Body1', 'Remy_Body', 'Body']) {
    const root = new THREE.Group()
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial())
    mesh.name = name
    root.add(mesh)
    const original = mesh.material
    prepareCharacter(root)
    assert.notEqual(mesh.material, original, name + ' skin material is cloned')
    assert.equal(root.userData.skinMaterials.length, 1, name)
  }
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial())
  cloth.name = 'Remy_Shirt'
  const root = new THREE.Group()
  root.add(cloth)
  prepareCharacter(root)
  assert.equal(root.userData.skinMaterials.length, 0, 'clothes are not skin')
})

test('the arms hang down from the T-pose, on every rig copy', () => {
  for (const side of [['LeftArm', 'LeftForeArm', 1], ['RightArm', 'RightForeArm', -1]]) {
    const root = new THREE.Group()
    const arm = new THREE.Bone(); arm.name = 'mixamorig' + side[0]
    const fore = new THREE.Bone(); fore.name = 'mixamorig' + side[1]
    fore.position.set(side[2] * 2, 0, 0)
    arm.add(fore)
    root.add(arm)
    const copy = arm.clone(); copy.name = 'mixamorig5' + side[0] + '_3'
    copy.position.set(0, 3, 0)
    root.add(copy)
    armsDown(root)
    for (const b of [arm, copy]) {
      const f = b.children[0]
      const d = f.getWorldPosition(new THREE.Vector3()).sub(b.getWorldPosition(new THREE.Vector3())).normalize()
      assert.ok(d.y < -0.9, side[0] + ' forearm points down, got ' + d.y)
    }
  }
})

test('children load the same character as adults, scaled by age', () => {
  const cases = repoFile('components/CausalCase.jsx')
  assert.match(cases, /heightScale: characterHeightScale\(base, figureAgeFromText\(caseFile\.vignette\)\)/)
  const body = repoFile('components/CausalBody3D.jsx')
  assert.match(body, /holder\.scale\.setScalar\(heightScale\)/)
  assert.match(body, /swapCharacter\(built, holder\)/)
})

test('age in the vignette sets the height: a 9-year-old is about 0.68, adults are 1', () => {
  assert.equal(figureAgeFromText('A 9-year-old boy has a sore throat.'), 9)
  assert.equal(figureAgeFromText('Sore throat in a 15 year old girl'), 15)
  assert.equal(figureAgeFromText('A 45-year-old man'), 45)
  assert.equal(figureAgeFromText('No age given here'), null)
  assert.ok(Math.abs(characterHeightScale({ child: true }, 9) - 0.68) < 0.01, '9-year-old')
  assert.ok(Math.abs(characterHeightScale({ child: false }, 15) - 0.905) < 0.02, '15-year-old is a teen')
  assert.equal(characterHeightScale({ child: false }, 45), 1, 'adult')
  assert.equal(characterHeightScale({ child: true }, null), 0.68, 'child without an age')
  assert.equal(characterHeightScale({ child: false }, null), 1, 'adult without an age')
})

test('a marker on a scaled character sits inside the scaled body, above the feet', () => {
  const adult = characterMarkerPosition(100, 42, 1)
  const child = characterMarkerPosition(100, 42, 0.68)
  assert.ok(child.y > -1.9, 'above the feet line')
  assert.ok(child.y < adult.y, 'lower on a child than on an adult')
  assert.ok(Math.abs(child.z) < Math.abs(adult.z) + 1e-9, 'front depth scales with the body')
})

test('the sign markers are small so they do not cover the face', () => {
  const body = repoFile('components/CausalBody3D.jsx')
  assert.match(body, /sphereGeometry args=\{\[0\.03, /)
  assert.doesNotMatch(body, /sphereGeometry args=\{\[0\.055/)
})

test('the camera frames the face and upper body when a character is shown', () => {
  const body = repoFile('components/CausalBody3D.jsx')
  assert.match(body, /targetY: CHARACTER_FEET_Y \+ 0\.78 \* H/)
  assert.match(body, /distance: 1\.0 \* CHARACTER_HEIGHT/, 'same distance for children, so they look smaller')
})

test('a texture-less character gets plain colours per mesh, and the sign tint keeps them', () => {
  const root = new THREE.Group()
  const body = new THREE.Mesh(new THREE.BoxGeometry(1, 10, 1), new THREE.MeshStandardMaterial({ name: 'Bodymat' }))
  body.name = 'Ch38_Body'
  const shirt = new THREE.Mesh(new THREE.BoxGeometry(2, 4, 2), new THREE.MeshStandardMaterial({ name: 'Ch38_body' }))
  shirt.name = 'Ch38_Shirt'
  const textured = new THREE.MeshStandardMaterial({ name: 'Other', map: new THREE.Texture() })
  const other = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), textured)
  other.name = 'Ch38_Shorts'
  root.add(body, shirt, other)
  giveFallbackColours(root, 'female')
  assert.equal(body.material.color.getHex(), new THREE.Color(fallbackColour('Ch38_Body', 'female')).getHex(), 'body is skin toned')
  assert.notEqual(shirt.material.color.getHex(), body.material.color.getHex(), 'shirt is not skin toned')
  assert.equal(other.material, textured, 'a textured material is left alone')
  prepareCharacter(root)
  const skinBefore = body.material.color.getHex()
  tintSkin(root, [])
  assert.equal(body.material.color.getHex(), skinBefore, 'no cues keep the plain skin colour')
  tintSkin(root, ['pallor'])
  assert.notEqual(body.material.color.getHex(), skinBefore, 'a cue still tints the plain skin colour')
  assert.equal(body.material.map, null, 'the skin stays without a map and is not replaced')
})

test('fallback colours are plausible and hair differs by sex', () => {
  assert.notEqual(fallbackColour('Hair', 'male'), fallbackColour('Hair', 'female'))
  assert.equal(fallbackColour('Unknown part', 'male'), '#8a8a8a')
  assert.notEqual(fallbackColour('Tops', 'male'), '#8a8a8a')
})

test('the texture plugin passes images it does not own back to the loader', () => {
  const parser = { json: { textures: [{ source: 0 }], images: [{ uri: 'x.jpg' }] }, associations: new Map() }
  assert.equal(dataTexturePlugin(parser).loadTexture(0), null)
})

test('the character texture code uses no blob, ImageBitmap or fetch path of its own', () => {
  const src = repoFile('components/body/characterTextures.js').split('\n').filter(l => !l.trim().startsWith('//')).join('\n')
  assert.ok(!/createObjectURL|createImageBitmap|fetch\(|new Blob/.test(src), 'data: images only')
  assert.ok(/new Image\(\)/.test(src), 'decodes with an img element')
})
