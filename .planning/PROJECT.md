# Birthday 3D Museum

## What This Is

A private, walkable birthday gift for the owner's partner, added to the existing portfolio at `/gift`. A playful low-poly world tells their story through at least five chronological memory rooms, photos, short videos, collectible hearts, surprises, and a final personal letter. It must work equally well on phones and laptops and ship in under a week.

## Core Value

The recipient can privately and comfortably explore their shared memories on her phone or laptop and always reach the personal letter.

## Requirements

### Validated

Existing capabilities observed in source, not newly runtime-verified:
- Next.js App Router portfolio with Firebase configuration, authentication, and configurable content.
- Independent pages and host-based rewrites already exist for the wedding invitation.
- React Three Fiber, drei, Three.js, Framer Motion, and GSAP are installed.
- Phase 1 isolated room/controls accepted by the user on 2026-10-27; exact device/browser versions unspecified.
- Config-built entrance, five memory rooms, letter destination and optional bonus room implemented; production-browser walkthrough reached the letter with zero hearts and tested full-text reveal.
- Source privacy boundary, room/media scheduling, procedural sound, instanced hearts/props and media budgets tested locally. Live Firebase/production deployment remain unverified.

### Active

- [ ] Private recipient access with protected photos, videos, and letter.
- [ ] Isolated `/gift` route and `gift.` subdomain in the same repository and Vercel project.
- [ ] First-person desktop and mobile exploration through five or more chronological rooms.
- [ ] Config-driven world, photo viewing, proximity video playback, collectible hearts, and secret bonus room.
- [ ] Unconditionally reachable letter finale with typewriter reveal and confetti.
- [ ] Bounded media loading, visible loading progress, and real-device verification.

### Out of Scope

- A second app, monorepo, or second Vercel project — reuse this portfolio.
- Blender-authored environment, avatar animation, or physics engine — use procedural geometry and AABB collision.
- Gift content management UI, public registration, multiplayer, or public discovery — one private gift.
- Portfolio redesign or unrelated authentication cleanup — preserve existing functionality.

## Context

Source of truth: `.planning/BRIEF.md` plus the user's 2026-10-27 adjustments, reflected in this project document, REQUIREMENTS.md, ROADMAP.md, and config.json. Those adjustments supersede original schedule, phase ordering, media lifetime, and workflow settings. Open personal-content questions remain open.

Repository: `R:/Works/Portfolio`. Installed stack observed in package.json: Next.js 16.1.4, React 19.2.3, TypeScript 5, Tailwind CSS 4, @react-three/fiber 9.5.0, drei 10.7.7, Three.js 0.183.1, Firebase 12.8.0. These are installed constraints, not recommendations to upgrade.

Integration points: `src/app/layout.tsx`, `src/components/Providers.tsx`, `src/components/layout/SiteLayout.tsx`, `src/components/ThemeInitializer.tsx`, `src/components/layout/LoadingScreen.tsx`, and `src/proxy.ts`. A nested gift layout alone does not bypass the root providers or injected theme. Existing wedding route exclusions are useful precedents but do not establish complete isolation.

Firebase authentication and Storage initialization exist. However, `src/lib/firebase/storage.ts` currently uploads through `/api/upload` and returns a public Vercel Blob URL. This helper must not be reused for private gift media. `firebase.json` currently declares Firestore rules only; gift Storage rules and delivery must be explicitly implemented and verified.

## Constraints

- **Hosting:** Same repository and Vercel project; rewrite `gift.<domain>` to `/gift`, preserve wedding behavior and static/API routes, support previews at `/gift`.
- **Privacy:** Phase 1 uses only non-personal placeholders from `public/`. At the start of Phase 2, establish backend-verified recipient login, exact-UID Storage rules, bucket CORS, and fixture-based authorization checks. No real personal media is uploaded before those rules are live. Private media uses SDK `getBlob`/`getBytes` after sign-in or an identity-verifying API route; never `getDownloadURL()` token URLs or ordinary portfolio-user access.
- **Mobile:** Touch movement and look in portrait and landscape, including iOS Safari; no dependence on pointer lock for touch devices.
- **Performance:** Load current media on demand and lazy-prefetch only the next room; keep loaded textures/videos cached. Add room unloading/backtrack reload only if device tests show memory problems. Stop media and clear private references on sign-out/unmount. Max two videos playing, DPR around 1.5-2, no real-time shadows; first load target under about 10 MB before personal media.
- **Media:** WebP images at max 1024 px side (2048 for selected hero shots); MP4/H.264 clips at 720p and <=15 seconds.
- **Schedule:** No Day 1-6 schedule. Exact birthday deadline remains open and must not be inferred from the initialization date.
- **Workflow:** User explicitly authorized autonomous completion of all phases without further approval pauses on 2026-10-27. Four broad phases, coarse/sequential work; research, plan-check and automated verifier off. Record missing real-device/cloud/content evidence honestly instead of waiting for routine approvals. Planning tracked in Git. Current model, no model overrides requested.

## Key Decisions

| ID | Decision | Rationale | Outcome |
|----|----------|-----------|---------|
| D-01 | Bright stylized low-poly, first person, code-built rooms | Playful personal gift within deadline | Locked |
| D-02 | `/gift` and `gift.` rewrite in existing app/project | Preserve hosting simplicity | Locked |
| D-03 | No portfolio navigation, loader, effects, or theme bleed in gift | Independent experience | Locked |
| D-04 | Start Phase 2 with Firebase recipient account, exact-UID Storage rules and bucket CORS; authenticated SDK/API media, no download tokens | Protect content before any personal upload | Locked; Phase 1 public placeholders only |
| D-05 | One rooms config drives geometry, timeline, items, and hearts | Fast content replacement and scope control | Locked |
| D-06 | Straight timeline, 5+ memory rooms, hallways, and final letter | Coherent chronological journey | Locked |
| D-07 | WASD/mouse/E on desktop; joystick/drag/tap on mobile | Both device classes equally important | Locked |
| D-08 | AABB collision, movement damping, subtle bob/FOV/footsteps | Game feel without physics engine | Locked |
| D-09 | Full-screen photos and muted proximity videos, tap unmute | Accessible personal memories | Locked |
| D-10 | Hearts, hidden interactions, all-hearts bonus room | Optional exploration reward | Locked; eligible for agreed cut order |
| D-11 | Letter never gated by hearts | Recipient cannot miss the core gift | Locked |
| D-12 | Typewriter letter, soft music, confetti | Personal finale | Locked; music eligible for cut order |
| D-13 | Lazy-prefetch next room only, retain loaded media; eviction only if device evidence requires it; capped DPR, no dynamic shadows | Simpler implementation with device-driven optimization | Revised by user |
| D-14 | Never link gift from portfolio; keep personal assets outside public bundle | Avoid spoilers and public disclosure | Locked |

## Open Items

- Recipient name and account email/UID; password provisioned privately, never committed.
- Exact birthday date and readiness time in Asia/Calcutta.
- Main domain and confirmation of existing Vercel project/domain access.
- Five or more room titles, date labels, palettes, photos, videos, and captions.
- Final letter, secret message, and music selection with usage rights.
- Availability of iOS, Android, and laptop devices for final checks.

Placeholders are acceptable for development. Missing personal content does not block phase planning; production delivery requires real content and account/domain setup.

All feature source is now implemented with explicit synthetic placeholders. See `docs/GIFT_RELEASE.md` for measured evidence and `.planning/EXTERNAL-PREREQUISITES.md` for the remaining real private-release conditions. The project is not falsely marked deployed or personally complete.

## If Blocked

If blocked, cut extra rooms beyond five, then bonus room, then the second easter egg, then music. Record any cut in requirements and roadmap explicitly. Never cut mobile controls, protected access, or the letter. Do not silently remove any locked feature while drafting plans.

## Evolution

At phase transitions, reconcile requirements against verified work, update decisions and open items, and record changes in STATE.md. At milestone completion, review core value, scope, constraints, and deployment evidence. Existing portfolio capabilities remain protected regression targets.

---
*Last updated: 2026-10-27 after initialization from the approved setup and supplied brief.*


## Modern Gallery and Games — user revision, 2026-10-28
The user selected a warm realistic modern art museum with concrete, dark wood and dramatic spotlights, replacing the earlier paper-diorama visual treatment. Three optional activities appear as objects: quiz console, photo puzzle table and keepsake box with memory clues. Tone is equal romance/teasing, exploration has no target duration, difficulty is gentle with hints/skip, and rewards are optional photos/messages/keepsakes. Main letter remains unconditional. Phases 5/6 source and local verification are complete; see roadmap and milestone audit for unchanged private-release gaps.

## Locked interaction clarification — 2026-10-28
Walking with WASD and the mobile joystick is the MAIN mechanism and must remain enabled by default. Simplify the surrounding interface, not the walkable experience. The photo/game/clue and Previous/Next helper panel is available only through Hint, not always displayed. Map and shortcuts are optional assistance. This user clarification supersedes the earlier “walking optional by default” interpretation.
