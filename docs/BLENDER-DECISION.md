# Blender or Mixamo: decision record (2026-12-02)

Question from the member (msg 218): why not model the patient in Blender?

## Decision

The 3D patients use Mixamo characters (Remy for male, Shannon for female) in the private preview, with the procedural body as the fallback. Blender is not part of the build.

## Why

- Mixamo gives rigged, textured, human characters with a ready arm and torso skeleton. The arm and chest poses for the signs can be set on that skeleton in code.
- Building a human figure in Blender would take a modelling pass, a rig, skin weights and texture work. That is a large effort for a front-end lesson tool, and it still would not be clinically validated.
- Blender would add: full control of the mesh and face, custom clothing, and our own licence chain. That matters if the Mixamo licence is not confirmed (see `ASSET-LICENSES.md`, section 2).

## What is still open

- The Mixamo licence is not confirmed. If the member confirms it for shared use, keep Mixamo. If not, the next step is a CC0 character or a Blender model made for this project.
- Face realism is weak on the Mixamo characters. A Blender head would only be worth the effort if the member wants a closer likeness.

## Gemini four-week plan

The plan prompt (msgs 474 to 500) was copied out, but no returned plan is in the repo. It is not part of this decision.
