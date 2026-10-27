---
phase: 01-isolated-walkable-foundation
plan: "02"
subsystem: gift-world
tags: [r3f, controls, collision]
key-files:
  created: [src/components/gift/Room.tsx, src/components/gift/rooms.ts, src/components/gift/collision.ts, src/components/gift/collision.test.mjs, src/components/gift/PlayerController.tsx, src/components/gift/controller.ts, src/components/gift/audio.ts, src/components/gift/GiftScene.tsx]
  modified: [src/components/gift/GiftExperience.tsx, src/app/gift/gift.css]
metrics:
  completed: 2026-10-27
---

# Plan 01-02 Outcome

One 12x12 procedural pastel room, split doorway wall, 3-unit bounded landing, synthetic framed artwork, plants, rug and solid display pedestal. Room meshes/collision use the same config. Gift-only dynamic scene import, capped DPR and simple lighting without shadow maps. Shared ref-based controller provides damped, diagonal-normalized movement, pitch limits, reduced-motion support, real-distance procedural footsteps and mute.

## Task Commits

| Task | Commit |
|------|--------|
| Room, config and pure collision tests | 0f84525 |
| Desktop controls and interaction states | a85cfd5 |

## Validation

- `node --experimental-strip-types --test src/components/gift/collision.test.mjs`: 7/7 passed (door seam, tunneling, corner slide, floor/landing, pedestal, normalized diagonal, invalid/large delta).
- TypeScript passed; new gift/proxy targeted ESLint passed after correcting render-time texture mutation. R3F frame loop has a documented immutability-rule exception for imperative camera/shared input refs.
- Browser preview visibly renders the room. Enter gracefully fell back from unsupported pointer lock to drag-look; W approached the display, proximity prompt appeared, E opened the synthetic memory panel, Close returned to paused/resume with correct focus.
- Native laptop pointer lock and real-phone controls remain manual acceptance checks; in-app browser observations do not satisfy them.
- Explicit Node HTTP Host-header checks: gift host root and existing /gift both returned gift HTML/200; wedding host returned wedding metadata/200; a spoofed x-app-surface on /login returned ordinary portfolio HTML/200. Earlier Node fetch Host checks were ineffective; Node http resolves this testing limitation.

## Deviations

Collision tests use `.test.mjs` importing pure TypeScript through installed Node 24 stripping, avoiding a new test framework or TypeScript-config edits. Node emits only a harmless module-type detection notice. Synthetic display overlay is a single placeholder interaction, not the Phase 2 photo viewer. Desktop lock denial is supported by a real drag-look fallback.

## Next Plan Interface

TouchControls writes the same GiftInput moveX/moveZ/yaw/pitch refs; clearInput resets velocity and increments resetVersion. PlayerController reads them in useFrame. Experience coarse state controls input/overlay/pause. onReady/onNear/onStep/onContextLost are scene callbacks.

## Self-Check: PASSED

Implementation files and task commits exist. Collision/type/new-file lint pass and browser entry/interaction observed. Plan 03 completes touch/loading/recovery and human checkpoint; no personal content uploaded.
