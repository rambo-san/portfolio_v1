# Architecture Research

## Existing Boundaries

- Root app layout fetches public portfolio config, injects CSS variables, and mounts Providers and SiteLayout.
- Providers currently mount portfolio LoadingScreen and ThemeInitializer regardless of gift routing; SiteLayout only excludes known special routes.
- `src/proxy.ts` rewrites wedding subdomain root to its special route.
- Firebase config exports auth, Firestore, and Storage; current upload helper uses public Vercel Blob instead.

## Gift Boundaries to Plan

Gift route/client entry → independent access boundary → scene and overlay UI. Typed room config provides public geometry/placeholder metadata; private text/media are fetched only through authorized delivery. Movement, collision, proximity, collectibles, and room residency should remain separate modules under `src/components/gift`/`src/app/gift` with narrowly scoped shared integration edits.

Scene camera position drives active-room detection, interactions, collectibles, and bounded video scheduling. Load current media as needed and lazy-prefetch only the immediately next room; keep already loaded textures/videos cached. Add room eviction and backtrack reload only if a device test demonstrates memory problems. Sign-out/unmount still stops playback and clears private references. Viewer state suspends movement and handles pointer lock explicitly.

Nested layouts inherit root CSS/providers. Phase 1 must either bypass portfolio effects through a narrow route-aware boundary and scoped gift styling, or justify root-layout restructuring after inspecting regression risk. Do not assume wedding layout alone solves isolation.

## Build Order

1. Route isolation, controls, room/collision/loading using only non-personal public placeholders.
2. First recipient authentication, exact-UID Storage rules, CORS, and fixture-based denial checks; only after rules are live may personal uploads begin. Then config-driven timeline, varied displays, and private image/video viewer using SDK getBlob/getBytes or a verifying API route, never getDownloadURL token URLs.
3. Optional exploration and ungated letter finale/audio.
4. Real content, measured budgets, real devices, deployed domain verification.

R3F performance reference: https://r3f.docs.pmnd.rs/advanced/scaling-performance . Reuse resources, instance repeated geometry, and manage media/cache lifetime explicitly rather than assuming scene unmount frees everything.
