# Roadmap: Birthday 3D Museum

## Overview

Add a private birthday experience to the existing portfolio without disrupting its public pages. First build an isolated walkable room using only non-personal placeholders from `public/`. Start Phase 2 with recipient authentication, UID-specific Storage rules, bucket CORS, and denial checks before any real personal media is uploaded. Then build the memory timeline, playful discoveries, and unconditional letter finale. Finish with personal content and manual real-device release verification. Detailed execution plans are created per phase.

## Phases

- [x] **Phase 1: Isolated Walkable Foundation** - Explore one isolated room with public placeholders on laptop and phone. (completed 2026-10-27)
- [ ] **Phase 2: Private Access and Memory Timeline** - Establish recipient-only access first, then explore five configurable memory rooms.
- [x] **Phase 3: Playful Discoveries and Letter Finale** - Collect hearts, find secrets, and always reach the personal letter.
- [ ] **Phase 4: Personal Content and Release Verification** - Replace placeholders, verify devices and budgets, and deliver privately.

## Phase Details

### Phase 1: Isolated Walkable Foundation

**Goal:** Visitor can enter one isolated room using only non-personal public placeholders and move/interact safely on desktop and mobile.
**Depends on:** Nothing (first phase; existing portfolio is the integration base)
**Requirements:** HOST-01, HOST-02, LOAD-01, WORLD-01, CTRL-01, CTRL-02, CTRL-03
**Success Criteria:**

1. `/gift`, preview `/gift`, and gift-host rewrites resolve correctly; portfolio and wedding routes retain their normal layouts and behavior.
2. All displayed media is explicitly non-personal placeholder content from `public/`; no personal photos, videos, or letter are uploaded or bundled. Authentication and private Storage are deferred to the start of Phase 2.
3. Recipient can enter a code-built room, move through its doorway, and cannot walk through walls or off the floor using either desktop controls or touch controls.
4. Portrait/landscape touch input, mouse unlock, focus loss, and overlays do not leave movement stuck; damped movement and subtle game feel work.
5. Loading progress, asset errors, and unsupported WebGL states show understandable recovery UI; no portfolio overlay or theme interferes.

**Plans:** 3/3 plans complete

Plans:
**Wave 1**

- [x] 01-01-PLAN.md — Isolated gift route, host rewrite and placeholder entry.

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 01-02-PLAN.md — Procedural room, collision, desktop controller and movement feel.

**Wave 3** *(blocked on Wave 2 completion)*

- [x] 01-03-PLAN.md — Multi-touch controls, loading/recovery and manual device checkpoint.

### Phase 2: Private Access and Memory Timeline

**Goal:** Establish verified recipient-only access before uploading personal media, then let the recipient walk a configurable five-room journey and open private memories.
**Depends on:** Phase 1
**Requirements:** AUTH-01, AUTH-02, AUTH-03, WORLD-02, WORLD-03, WORLD-04, MEDIA-01, MEDIA-02, MEDIA-03, MEDIA-04
**Success Criteria:**

1. Before any personal-media upload, recipient authentication, exact-UID Storage rules, and bucket CORS are live; non-personal test fixtures demonstrate recipient access and anonymous/unrelated-account denial. Credentials, refresh, and sign-out work. Private delivery uses authenticated SDK `getBlob`/`getBytes` or a verifying API route, never `getDownloadURL()` token URLs.
2. Entrance, five distinct rooms, hallways, and final-room destination form a traversable config-driven route; palettes and frame/display arrangements vary without bespoke room scenes.
3. Nearby frames highlight, open a full-screen image/caption, and close back into exploration with safe input and mouse handling.
4. Videos play muted inline near the user, pause out of range, support explicit unmute/manual-play fallback, and never exceed two active players.
5. Current-room media loads when needed and only the immediately next room is prefetched. Previously loaded textures/videos may remain cached for backtracking; room unloading/reload machinery is added only if a device test demonstrates memory problems. Sign-out/unmount still clears private references and stops media.

**Plans:** 3 sequential source plans, implemented.

- [x] 02-01 Recipient access and private SDK delivery
- [x] 02-02 Chronological world and config
- [x] 02-03 Photo/video media integration

### Phase 3: Playful Discoveries and Letter Finale

**Goal:** Optional exploration rewards enrich the journey while every recipient can reach the complete personal letter.
**Depends on:** Phase 2
**Requirements:** PLAY-01, PLAY-02, PLAY-03, END-01, END-02, AUDIO-01
**Success Criteria:**

1. Hearts are collected once each, with correct HUD totals, pickup animation, and controllable sound.
2. Two hidden interactions are discoverable, and collecting all hearts unlocks a bonus room/message with consistent state.
3. A zero-heart walkthrough reaches the final envelope and reads the full letter; secrets never block the route.
4. Letter viewer supports typewriter reveal, immediate full-text reveal, and confetti at completion without trapping controls.
5. Background/finale music supports mute and graceful blocked-audio behavior; exploration works with sound unavailable.

**Plans:** 2 sequential source plans, implemented.

- [x] 03-01 Hearts, discoveries and bonus room
- [x] 03-02 Unconditional letter and soundscape

### Phase 4: Personal Content and Release Verification

**Goal:** Deliver the finished private gift on the existing hosting project with measured device, privacy, and performance evidence.
**Depends on:** Phase 3
**Requirements:** CONTENT-01, PERF-01, PERF-02, PERF-03, QA-01, SHIP-01, SHIP-02
**Success Criteria:**

1. Final name, room content, letter, bonus content, and selected music are supplied; no credentials or private media appear in public assets or committed client data.
2. Image/video formats meet the media budget; capped DPR, instancing, and no real-time shadows keep the full journey/backtrack responsive on the test phones. Add room eviction only if device evidence shows memory problems.
3. Measured initial gift transfer is below approximately 10 MB before personal media; gift scene imports do not make portfolio visitors load its 3D bundle.
4. Real iOS Safari, Android browser, and laptop pass sign-in through letter, rotation, audio fallback, media errors, refresh, and sign-out checks.
5. Gift HTTPS domain works in the same Vercel project; anonymous and unrelated-account asset requests are denied, gift is unlinked/noindex with neutral previews, public routes pass regression checks, and a fresh device completes the journey before the agreed deadline.

**Plans:** 2 sequential source plans, implemented.

- [x] 04-01 Asset budgets and instancing
- [x] 04-02 Content/release preparation and evidence

## If Blocked

If blocked, cut extra rooms beyond five, then bonus room, then second easter egg, then music. Any cut must update REQUIREMENTS.md and the affected phase explicitly. Mobile controls, privacy, and letter are mandatory. There is no Day 1-6 schedule. Exact birthday readiness time remains open.

## External Dependencies

Phase 1 needs only non-personal public placeholders. Phase 2 starts with recipient account, UID-specific private Storage rules, bucket CORS, and access verification. No real personal media may be uploaded until these rules are live and access checks pass. Vercel domain/DNS access, personal content, and real iOS/Android/laptop testing remain external dependencies; none are completed by setup.

## Progress

Execution order: 1 → 2 → 3 → 4. Coarse granularity and sequential plans; research, plan-check, and automated verifier agents off. Final acceptance is manual real-device testing with recorded evidence. Implementation requires the user's go-ahead.

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Isolated Walkable Foundation | 3/3 | Complete    | 2026-10-27 |
| 2. Private Access and Memory Timeline | 3/3 source | Live recipient/rules/CORS verification pending | - |
| 3. Playful Discoveries and Letter Finale | 2/2 | Source verified; placeholder content | 2026-10-27 |
| 4. Personal Content and Release Verification | 2/2 preparation | External content/deployment/device gates pending | - |
| 5. Modern Gallery | 2/2 | Source/local browser verified | 2026-10-28 |
| 6. Memory Games | 2/2 | Source/local browser verified; private release pending | 2026-10-28 |

**Roadmap review:** Revised and approved by the user on 2026-10-27. Proceed with placeholder-only Phase 1 planning; implementation remains a separate step.

## Current Release Gates

Implementation progressed autonomously by explicit user instruction on 2026-10-27. Phase 2 live privacy checks and Phase 4 real personal content, domain/deployment, deadline and final real-device checks remain required. No live credentials or recipient identity were supplied. Production defaults closed. This is not a completed private production release. See docs/GIFT_RELEASE.md and .planning/EXTERNAL-PREREQUISITES.md.


## Follow-up: Modern Gallery and Memory Games (planned 2026-10-28)

These additions follow the user brainstorming choices. Planning was followed by explicit $gsd-autonomous authorization; both follow-up source phases are now implemented and locally verified. Prior source history and outstanding Phase 2/4 live-release gates remain unchanged. Synthetic development is independent of those external gates; final release must include the checks below.

- [x] **Phase 5: Modern Gallery** — believable concrete/dark-wood architecture, focused warm lighting, revised gallery UI.
- [x] **Phase 6: Memory Games** — optional quiz console, photo puzzle table and memory-clue keepsake box.

### Phase 5: Modern Gallery
**Goal:** Replace the paper-diorama appearance with a warm modern gallery, preserving comfortable mobile exploration.
**Depends on:** Existing Phase 1-4 source implementation; external release gates remain open.
**Requirements:** VIS-01, VIS-02, VIS-03
**Success Criteria:**
1. Concrete, walnut, substantial frames/plinths and restrained metal details read as physical objects in same-view before/after screenshots.
2. Warm focused exhibit lighting and contact shading preserve readable art and clear routes with capped DPR, no default real-time shadows and bounded light/resource use.
3. Entry/HUD/viewers match the gallery, work at desktop/portrait/landscape, and retain keyboard/touch/reduced-motion/error handling.
**Plans:** 2 sequential plans: 05-01 materials/architecture/light; 05-02 interface/responsive verification.

### Phase 6: Memory Games
**Goal:** Offer three gentle optional activities discovered inside the museum, rewarding extra memories without restricting exploration.
**Depends on:** Phase 5 source completion
**Requirements:** GAME-01, GAME-02, GAME-03, GAME-04, GAME-05
**Success Criteria:**
1. Configurable untimed MCQs give playful feedback, hints, retry and optional assisted reveal.
2. A phone-friendly photo puzzle supports tap/keyboard tile swapping, reference hints and reliable completion.
3. Three memory clues can be discovered in any order and used to open an optional keepsake box, with hints/assisted reveal.
4. Each game can be skipped/closed, retains session progress and reveals optional photos/messages/keepsakes once; overlays correctly pause movement and restore focus.
5. Personal game content and rewards use the protected manifest/media store; sign-out clears state; a zero-game, zero-heart journey still reaches the complete letter.
**Plans:** 2 sequential plans: 06-01 quiz/puzzle/private game foundation; 06-02 clue box/rewards/integration.

Follow-up execution: 5 -> 6, then rerun the existing Phase 4 release checklist against the expanded experience. No new schedule or fabricated live-device acceptance.

Autonomous follow-up completed 2026-10-28: all four new plans have summaries and source/local-browser verification. See Phase 5/6 review artifacts and v1.0-MILESTONE-AUDIT.md. Existing Phase 2/4 external gaps prevent milestone completion/archival.
