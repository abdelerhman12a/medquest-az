// Where the optional 3D characters come from, one per sex. The app reads files from /public/mixamo,
// which is git-ignored and not part of the repository (see ASSET-LICENSES.md). The private preview
// build replaces this module with one that carries the same files inline, so the preview needs no
// request. If a file is missing, the procedural body stays on screen.
export const CHARACTER_SOURCES = {
  male: { url: '/mixamo/male.glb', base64: null },
  female: { url: '/mixamo/female.glb', base64: null },
}
