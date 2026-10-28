# Requirements: Birthday 3D Museum

**Defined:** 2026-10-27
**Core Value:** The recipient can privately explore shared memories on phone or laptop and always reach the personal letter.

## v1 Requirements

### Integration and Access

- [ ] **HOST-01**: Recipient can open `/gift` locally and on Vercel previews, and `gift.<domain>` on the existing production Vercel project.
- [x] **HOST-02**: Gift pages render without portfolio navigation, footer, loading overlay, game effects, or theme interference; existing portfolio and wedding pages retain their behavior.
- [ ] **AUTH-01**: Recipient can sign in with her designated Firebase email/password account; invalid credentials are rejected by the backend and no password is embedded in client code.
- [ ] **AUTH-02**: Only the recipient's specific UID can read gift Storage objects; anonymous and unrelated accounts are denied. Configure bucket CORS and use authenticated SDK `getBlob`/`getBytes` or an API route verifying her identity, never `getDownloadURL()` token URLs. No real personal media is uploaded before the rules are live and fixture-based access checks pass; private letter delivery is likewise identity-checked.
- [ ] **AUTH-03**: Recipient can sign out and return after refresh with a correctly restored or expired session, without stale private media remaining visible after sign-out.
- [x] **LOAD-01**: Recipient sees loading progress and a retryable error or helpful unsupported-WebGL message rather than a blank screen.

### Walkable World

- [x] **WORLD-01**: Recipient can enter a bright low-poly first-person room built from code and walk through doorways without passing through walls or leaving the floor.
- [x] **CTRL-01**: Laptop user can move with WASD, look with pointer-locked mouse, interact with E/click, and release the mouse with Esc.
- [x] **CTRL-02**: Phone user can move with a left joystick, drag on the right to look, and tap to interact in portrait and landscape without browser scrolling or stuck input.
- [x] **CTRL-03**: Movement has smooth acceleration/damping, subtle head-bob, a mild movement FOV response, footsteps, and controlled stopping near interactions; overlays and lost focus pause/reset movement.
- [x] **WORLD-02**: Recipient can follow an entrance and straight chronological timeline through at least five memory rooms and connecting hallways to a final letter room.
- [x] **WORLD-03**: Owner can add a room or replace its media through the shared room configuration without hand-building a separate scene.
- [x] **WORLD-04**: Rooms have distinct palettes and a mix of wall frames, string polaroids, video display, pedestal, and hanging-cluster arrangements.

### Memory Media

- [x] **MEDIA-01**: Nearby photo frames highlight and offer an E/tap prompt; recipient can open a full-screen image and caption, then close it and resume safely.
- [ ] **MEDIA-02**: Nearby videos play muted inline, pause out of range, allow tap-to-unmute, and never have more than two active players.
- [ ] **MEDIA-03**: Recipient's Enter gesture initializes audio/video where supported, with visible manual-play fallback when browser policies block playback.
- [ ] **MEDIA-04**: Fetch current-room media on demand through the authorized delivery path and lazy-prefetch only the immediately next room. Keep loaded textures/videos cached for backtracking; defer room unloading and backtrack reload unless device tests show memory problems. Stop media and clear private references on sign-out/unmount.

### Play and Finale

- [x] **PLAY-01**: Recipient can collect each floating heart once, see progress in the HUD, and receive pop animation and pickup sound feedback.
- [x] **PLAY-02**: Recipient can discover at least two hidden interactions, including a moving painting or secret door.
- [x] **PLAY-03**: Collecting all hearts unlocks a secret bonus room/message without blocking the main route or letter.
- [x] **END-01**: Recipient can reach the final desk/envelope and read the full personal letter even with zero hearts collected.
- [x] **END-02**: Letter opens full screen with a gentle typewriter reveal, a way to reveal the complete text immediately, and confetti at completion.
- [x] **AUDIO-01**: Recipient can control soft background/finale music and mute sound; unavailable or blocked audio does not stop exploration.

### Content and Release

- [ ] **CONTENT-01**: Phase 1 uses only non-personal media from `public/`. After Phase 2 recipient-only authorization rules are live and verified, owner can supply finalized name, timeline labels, palettes, photos, captions, videos, bonus content, and letter without placing secrets or personal media in public assets.
- [ ] **PERF-01**: Delivered images are WebP <=1024 px max side except selected <=2048 px hero shots; videos are H.264 MP4 <=720p and <=15 seconds.
- [ ] **PERF-02**: Gift caps device pixel ratio around 1.5-2, avoids real-time shadows, uses instancing for repeated props/hearts, and stays responsive during a full walkthrough and backtrack on test devices. Add room texture/video eviction only if a device test demonstrates memory problems.
- [x] **PERF-03**: Initial gift transfer before personal media is under approximately 10 MB and ordinary portfolio pages do not load the gift scene/Three.js through gift imports.
- [ ] **QA-01**: Full sign-in-to-letter journey passes on real iOS Safari, Android browser, and a laptop, including rotation, overlay close, media failures, refresh, and sign-out.
- [ ] **SHIP-01**: Production gift subdomain resolves with HTTPS on the existing project, private-asset denial checks pass, and existing portfolio/wedding routes pass regression checks.
- [ ] **SHIP-02**: Gift has no portfolio homepage link, no personal-content social previews, and no search indexing; fresh-device walkthrough is completed before the agreed birthday deadline.

## v2 Requirements

None committed. If blocked, the agreed cut order can defer optional features only with an explicit scope update.

## Out of Scope

| Feature | Reason |
|---------|--------|
| Second app or Vercel project | Same repository and project are locked |
| Blender environment or physics engine | Procedural boxes and AABB collision fit the deadline |
| Avatar, multiplayer, public registration | Private first-person experience for one recipient |
| Gift admin/editor UI | Typed config and private storage are sufficient |
| Portfolio redesign | Unrelated to the gift |

## User Stories

- As the recipient, I unlock a private world and explore our memories comfortably on my phone or laptop.
- As the recipient, I discover optional surprises but can always reach and read the letter.
- As the owner, I replace placeholder content without rewriting the world or exposing private assets.

## Definition of Done

All retained v1 requirements verified through manual real-device acceptance; real content supplied only after recipient-specific authorization rules are live; private account and media authorization tested against anonymous and unrelated accounts; bucket CORS and authenticated SDK/API delivery work; production domain works; existing pages still work. Research, plan-check, and automated verifier agents are disabled. There is no day-by-day schedule. Do not claim device or deployment checks passed without evidence.

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| HOST-01 | Phase 1 | Routing implemented; production domain verification pending |
| HOST-02 | Phase 1 | Complete |
| AUTH-01 | Phase 2 | Implemented; recipient account/live sign-in pending |
| AUTH-02 | Phase 2 | Implemented; live UID rules/CORS/denial checks pending |
| AUTH-03 | Phase 2 | Implemented; real private-session verification pending |
| LOAD-01 | Phase 1 | Complete |
| WORLD-01 | Phase 1 | Complete |
| CTRL-01 | Phase 1 | Complete |
| CTRL-02 | Phase 1 | Complete |
| CTRL-03 | Phase 1 | Complete |
| WORLD-02 | Phase 2 | Complete |
| WORLD-03 | Phase 2 | Complete |
| WORLD-04 | Phase 2 | Complete |
| MEDIA-01 | Phase 2 | Complete |
| MEDIA-02 | Phase 2 | Implemented; real-device video acceptance pending |
| MEDIA-03 | Phase 2 | Implemented; real-device gesture acceptance pending |
| MEDIA-04 | Phase 2 | Implemented; private SDK verification pending |
| PLAY-01 | Phase 3 | Complete |
| PLAY-02 | Phase 3 | Complete |
| PLAY-03 | Phase 3 | Complete |
| END-01 | Phase 3 | Complete |
| END-02 | Phase 3 | Complete |
| AUDIO-01 | Phase 3 | Complete |
| CONTENT-01 | Phase 4 | Pending owner personal content |
| PERF-01 | Phase 4 | Synthetic fixtures pass; final personal media pending |
| PERF-02 | Phase 4 | Optimized; physical-device memory test pending |
| PERF-03 | Phase 4 | Complete |
| QA-01 | Phase 4 | Pending final real-device release checks |
| SHIP-01 | Phase 4 | Pending existing-project deployment/domain/live access |
| SHIP-02 | Phase 4 | Privacy metadata done; deadline/fresh-device release pending |

**Coverage:** 30 v1 requirements; 30 mapped; 0 unmapped. Each requirement belongs to exactly one phase; earlier integration checks remain release regression targets.

## Autonomous implementation and release status (2026-10-27)

All feature source is implemented. Checked boxes indicate developer/user-accepted capability; unchecked rows preserve actual external/content/device requirements. Phase 1 was accepted by the user, whose device/browser versions were not supplied. Full sign-in-to-final-gift physical-device release evidence is still pending. No personal content was fabricated or uploaded.


## Follow-up requirements — 2026-10-28
- [x] VIS-01: Believable modern gallery geometry/materials: concrete, dark wood, thick frames and substantial furnishings. Phase 5.
- [x] VIS-02: Dramatic warm exhibit lighting with readable navigation and bounded mobile rendering cost. Phase 5.
- [x] VIS-03: Coherent responsive gallery interface preserving all controls/accessibility/recovery. Phase 5.
- [x] GAME-01: Optional configurable relationship MCQs with feedback and gentle assistance. Phase 6.
- [x] GAME-02: Accessible tap/keyboard photo puzzle with hints and assisted reveal. Phase 6.
- [x] GAME-03: Keepsake box solved from three discoverable memory clues. Phase 6.
- [x] GAME-04: Optional rewards, session continuity, explicit skip/assisted semantics, safe overlay/input lifecycle. Phase 6.
- [x] GAME-05: Protected configurable game content, session cleanup, and unconditional letter/main route. Phase 6.
