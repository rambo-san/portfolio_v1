<!-- GSD:project-start source:PROJECT.md -->
## Project

**Birthday 3D Museum**

A private, walkable birthday gift for the owner's partner, added to the existing portfolio at `/gift`. A playful low-poly world tells their story through at least five chronological memory rooms, photos, short videos, collectible hearts, surprises, and a final personal letter. It must work equally well on phones and laptops and ship in under a week.

**Core Value:** The recipient can privately and comfortably explore their shared memories on her phone or laptop and always reach the personal letter.

### Constraints

- **Hosting:** Same repository and Vercel project; rewrite `gift.<domain>` to `/gift`, preserve wedding behavior and static/API routes, support previews at `/gift`.
- **Privacy:** Phase 1 uses only non-personal placeholders from `public/`. At the start of Phase 2, establish backend-verified recipient login, exact-UID Storage rules, bucket CORS, and fixture-based authorization checks. No real personal media is uploaded before those rules are live. Private media uses SDK `getBlob`/`getBytes` after sign-in or an identity-verifying API route; never `getDownloadURL()` token URLs or ordinary portfolio-user access.
- **Mobile:** Touch movement and look in portrait and landscape, including iOS Safari; no dependence on pointer lock for touch devices.
- **Performance:** Load current media on demand and lazy-prefetch only the next room; keep loaded textures/videos cached. Add room unloading/backtrack reload only if device tests show memory problems. Stop media and clear private references on sign-out/unmount. Max two videos playing, DPR around 1.5-2, no real-time shadows; first load target under about 10 MB before personal media.
- **Media:** WebP images at max 1024 px side (2048 for selected hero shots); MP4/H.264 clips at 720p and <=15 seconds.
- **Schedule:** No Day 1-6 schedule. Exact birthday deadline remains open and must not be inferred from the initialization date.
- **Workflow:** User explicitly authorized autonomous completion of all phases without further approval pauses on 2026-10-27. Four broad phases, coarse/sequential work; research, plan-check and automated verifier off. Record missing real-device/cloud/content evidence honestly instead of waiting for routine approvals. Planning tracked in Git. Current model, no model overrides requested.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

# Stack Research

**Date:** 2026-10-27. Scope: add the gift to the installed portfolio, not select a new stack.

Use installed Next.js 16.1.4 / React 19.2.3 / TypeScript / Tailwind 4, R3F 9.5.0, drei 10.7.7, Three.js 0.183.1, and Firebase 12.8.0. No upgrade is needed for setup. Load the gift scene from a client entry with a dynamic import; keep Three.js imports inside gift components.

Next.js documents `proxy.ts` request rewrites: https://nextjs.org/docs/app/api-reference/file-conventions/proxy . Extend the existing `src/proxy.ts`, preserving wedding rewrites. Proxy routing does not constitute authorization.

Phase 1 uses non-personal placeholders from public/. At the start of Phase 2, use Firebase Auth for credential verification and Storage authorization for media: https://firebase.google.com/docs/storage/security/rules-conditions . Match the recipient's specific UID, configure bucket CORS, and verify access with non-personal fixtures before uploading real media. Use SDK getBlob/getBytes after sign-in or an API route verifying the recipient identity; never getDownloadURL token URLs.

No physics engine, Blender, extra app, or generic auth package is required. AABB collision and procedural geometry are locked brief decisions.

Confidence: high for installed versions and integration points (source inspection). User disabled further research; implementation and deployed configuration require direct verification instead. Source checks are now recorded in docs/GIFT_RELEASE.md, with live-service gaps explicit.
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
