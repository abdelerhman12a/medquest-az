// Preview-only stand-in for the three.js meshopt decoder. The real decoder compiles a WebAssembly
// module as soon as it is imported, and a page policy that blocks WebAssembly compilation turns that
// into an error on the whole page. The preview's optional Mixamo characters are plain GLB files with
// no meshopt compression, so nothing needs the decoder. With supported set to false, GLTFLoader skips
// meshopt data, and a file that required it falls back to the procedural body (see loadCharacter.js).
export const MeshoptDecoder = { supported: false, ready: Promise.resolve() }
