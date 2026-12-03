// Helpers for the optional Mixamo character on the causal body view. This file loads nothing:
// it frames, splits, tints and breathes a character that the caller has already loaded.
// The procedural body in buildBody.js stays the fallback.
import * as THREE from 'three'
import { skinColorFor } from './buildBody.js'
import { SEAT_HIP_Y } from '../../src/engine/body.js'

// Same frame as buildFigure(): feet at y = -1.9, crown near +1.9, centred on the origin.
export const CHARACTER_HEIGHT = 3.8
export const CHARACTER_FEET_Y = -1.9

// Skin meshes are the ones named like "<prefix>_Body". Their material is cloned so the skin
// can take a sign tint without changing the clothes, which share the original material.
const SKIN_MESH = /Body\d*$/i
const SPINE_BONE = /Spine[12]$/
const HEAD_BONE = /Head$/
const LEG_BONE = /^(Left|Right)(UpLeg|Leg|Foot)$/
const BREATH_AXIS = new THREE.Vector3(1, 0, 0)
const BREATH_ANGLE = 0.02

// Scales the object so its height is CHARACTER_HEIGHT, puts the feet on CHARACTER_FEET_Y and
// centres it on x and z. Returns the same object.
export function frameCharacter(object3d, height = CHARACTER_HEIGHT) {
  object3d.updateMatrixWorld(true)
  const size = new THREE.Box3().setFromObject(object3d).getSize(new THREE.Vector3())
  if (!(size.y > 0)) return object3d
  object3d.scale.multiplyScalar(height / size.y)
  object3d.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(object3d)
  const c = box.getCenter(new THREE.Vector3())
  object3d.position.x -= c.x
  object3d.position.z -= c.z
  object3d.position.y += CHARACTER_FEET_Y - box.min.y
  object3d.updateMatrixWorld(true)
  return object3d
}

// Puts the arms down from the Mixamo T-pose. Mixamo FBX files can carry several copies of the rig
// (the GLB keeps them as "mixamorig5LeftArm_3" and so on), so every copy is posed. Each upper arm
// turns in world space until its forearm points down and slightly out. Returns the object.
export const boneKey = o => o.name.replace(/^mixamorig\d*/, '').replace(/_\d+$/, '')
export function armsDown(object3d) {
  object3d.updateMatrixWorld(true)
  const bones = []
  object3d.traverse(o => { if (o.isBone) bones.push(o) })
  for (const [upper, lower] of [['LeftArm', 'LeftForeArm'], ['RightArm', 'RightForeArm']]) {
    for (const arm of bones.filter(b => boneKey(b) === upper && b.parent)) {
      let fore = null
      arm.traverse(o => { if (!fore && o !== arm && o.isBone && boneKey(o) === lower) fore = o })
      if (!fore) continue
      arm.updateMatrixWorld(true)
      const v = fore.getWorldPosition(new THREE.Vector3()).sub(arm.getWorldPosition(new THREE.Vector3())).normalize()
      const side = v.x >= 0 ? 1 : -1
      const target = new THREE.Vector3(side * 0.22, -1, 0).normalize()
      const worldQ = arm.getWorldQuaternion(new THREE.Quaternion())
      const newWorldQ = new THREE.Quaternion().setFromUnitVectors(v, target).multiply(worldQ)
      const parentQ = arm.parent.getWorldQuaternion(new THREE.Quaternion())
      arm.quaternion.copy(parentQ.invert().multiply(newWorldQ))
      arm.updateMatrixWorld(true)
    }
  }
  return object3d
}

// Puts the arms down, clones the skin material on skin meshes and records the spine bones for
// breathing. Returns the object.
export function prepareCharacter(object3d) {
  armsDown(object3d)
  const skinMaterials = []
  const spineBones = []
  const headBones = []
  object3d.traverse(o => {
    if (o.isMesh && SKIN_MESH.test(o.name || '')) {
      const cloned = [].concat(o.material).map(m => {
        const c = m.clone()
        c.name = (m.name || 'skin') + '_skin'
        // The colour before any sign tint (white when the texture loaded, a plain skin colour when it did not).
        c.userData.baseColor = m.color.clone()
        skinMaterials.push(c)
        return c
      })
      o.material = Array.isArray(o.material) ? cloned : cloned[0]
    }
    if (o.isBone && SPINE_BONE.test(o.name || '')) {
      spineBones.push({ bone: o, base: o.quaternion.clone() })
    }
    if (o.isBone && HEAD_BONE.test(o.name || '')) {
      headBones.push({ bone: o, base: o.quaternion.clone() })
    }
  })
  // The arm bones as they hang now. poseCharacterArms() starts from these, so a pose never piles up.
  const armBones = []
  object3d.traverse(o => { if (o.isBone && /^(Left|Right)(Fore)?Arm$/.test(boneKey(o))) armBones.push({ bone: o, base: o.quaternion.clone() }) })
  object3d.userData.armBones = armBones
  // The leg bones as they stand now. poseCharacterLegs() starts from these, so a seated pose never piles up.
  const legBones = []
  object3d.traverse(o => { if (o.isBone && LEG_BONE.test(boneKey(o))) legBones.push({ bone: o, base: o.quaternion.clone() }) })
  object3d.userData.legBones = legBones
  // Height of the hip joint above the feet line (scene units, character frame). Seating lowers the
  // figure so this joint sits at the top of the exam couch.
  const upLeg = legBones.find(b => boneKey(b.bone) === 'LeftUpLeg')
  object3d.userData.hipHeight = upLeg ? upLeg.bone.getWorldPosition(new THREE.Vector3()).y : 0.06
  // Depth of the knee when seated (character frame, scene units), read from this rig's skeleton rather than
  // assumed. The seated pose is applied, the knee is read, and the standing pose is put back.
  poseCharacterLegs(object3d, true)
  const knee = legBones.find(b => boneKey(b.bone) === 'LeftLeg')
  object3d.userData.kneeZ = knee ? knee.bone.getWorldPosition(new THREE.Vector3()).z : SEAT_KNEE_Z
  poseCharacterLegs(object3d, false)
  object3d.userData.skinMaterials = skinMaterials
  object3d.userData.spineBones = spineBones
  object3d.userData.headBones = headBones
  return object3d
}

// Tints the cloned skin materials with the sign cues. The texture already carries the skin
// tone, so the tint is the ratio between the cue colour and the plain skin colour. The ratio
// multiplies the material's own colour and never replaces its texture (the map stays as loaded).
export function tintSkin(object3d, cues = []) {
  const materials = object3d && object3d.userData && object3d.userData.skinMaterials
  if (!materials || !materials.length) return
  const base = skinColorFor([])
  const cue = skinColorFor(cues)
  const ratio = new THREE.Color(cue.r / base.r, cue.g / base.g, cue.b / base.b)
  for (const m of materials) {
    const own = m.userData.baseColor || new THREE.Color(1, 1, 1)
    m.color.copy(own).multiply(ratio)
  }
}

// Small chest movement on the spine bones: a fraction of a degree forward and back, on the
// same period as the procedural body. t is seconds; periodS is the breathing period.
export function breatheCharacter(object3d, t, periodS) {
  const bones = object3d && object3d.userData && object3d.userData.spineBones
  if (!bones || !bones.length) return
  const s = periodS ? Math.sin((2 * Math.PI * t) / periodS) : 0
  for (const { bone, base } of bones) {
    const tilt = new THREE.Quaternion().setFromAxisAngle(BREATH_AXIS, BREATH_ANGLE * s)
    bone.quaternion.copy(base).multiply(tilt)
  }
}

// Seated on the exam couch: each thigh turns forward (horizontal), each shin hangs straight down
// and each foot points forward. Works in world space, like armsDown(), and starts from the bones'
// standing pose (the stored base), so a change never piles up. Copies of the rig are all posed.
// seated false puts the legs back. Returns the object.
export function poseCharacterLegs(object3d, seated) {
  const bones = object3d && object3d.userData && object3d.userData.legBones
  if (!bones || !bones.length) return object3d
  for (const { bone, base } of bones) bone.quaternion.copy(base)
  object3d.updateMatrixWorld(true)
  if (!seated) return object3d
  const all = []
  object3d.traverse(o => { if (o.isBone) all.push(o) })
  const aim = (bone, child, target) => {
    bone.updateMatrixWorld(true)
    const v = child.getWorldPosition(new THREE.Vector3()).sub(bone.getWorldPosition(new THREE.Vector3())).normalize()
    const worldQ = bone.getWorldQuaternion(new THREE.Quaternion())
    const newWorldQ = new THREE.Quaternion().setFromUnitVectors(v, target.clone().normalize()).multiply(worldQ)
    const parentQ = bone.parent.getWorldQuaternion(new THREE.Quaternion())
    bone.quaternion.copy(parentQ.invert().multiply(newWorldQ))
    bone.updateMatrixWorld(true)
  }
  for (const side of ['Left', 'Right']) {
    for (const up of all.filter(b => boneKey(b) === side + 'UpLeg' && b.parent)) {
      let knee = null
      let foot = null
      up.traverse(o => {
        if (!o.isBone || o === up) return
        if (!knee && boneKey(o) === side + 'Leg') knee = o
        else if (!foot && boneKey(o) === side + 'Foot') foot = o
      })
      if (!knee || !foot) continue
      // Thigh: forward, a little outward. The side comes from where the knee sits.
      const outward = side === 'Left' ? 0.08 : -0.08
      aim(up, knee, new THREE.Vector3(outward, 0, 1))
      // Shin: straight down.
      aim(knee, foot, new THREE.Vector3(0, -1, 0))
      // Foot: toes forward and a little down.
      const toe = foot.children.find(c => c.isBone) || null
      if (toe) aim(foot, toe, new THREE.Vector3(0, -0.35, 1))
    }
  }
  return object3d
}

// The height the figure is lowered by when seated on the couch, in the holder frame: the holder
// is scaled by heightScale about the feet, so the hip joint moves to SEAT_HIP_Y.
export function seatedHolderY(character, heightScale) {
  const hip = (character && character.userData && character.userData.hipHeight) || 0.06
  return SEAT_HIP_Y - heightScale * hip
}

// The depth every seated knee is placed at, in scene units (the couch front is at 0.72, the procedural
// knee at SEATED_THIGH 0.86 in buildBody.js). It is a target, not a rig measurement: each rig's own knee
// depth is read from its skeleton in prepareCharacter() and stored as userData.kneeZ. Measured round 5:
// Mixamo male knee 0.824, Mixamo female knee 0.694 (the female was 0.13 too shallow when a single 0.82 was used).
// The holder is scaled about the origin by heightScale, so its knee sits at heightScale * kneeZ before the shift.
// Shifting the holder by SEAT_KNEE_Z - heightScale * kneeZ puts every knee at SEAT_KNEE_Z.
export const SEAT_KNEE_Z = 0.82
export function seatedHolderZ(heightScale, kneeZ = SEAT_KNEE_Z) {
  return SEAT_KNEE_Z - heightScale * kneeZ
}
