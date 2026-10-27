# Research Summary: Birthday 3D Museum

**Date:** 2026-10-27
**Method:** Inline inspection of existing source and official documentation. No agents spawned. No runtime, emulator, cloud, or real-device checks performed.

The installed stack supports the brief without a second app or framework upgrade. The key integration work is independent route presentation, private recipient/media authorization, and reliable touch controls. Existing wedding host rewrites and independent 3D routes provide useful patterns.

Two repository-specific findings shape the roadmap: the upload helper returns public Vercel Blob URLs, and root providers apply portfolio loader/theme effects above nested layouts. Reusing either naively would violate the brief. A third security implication follows from the portfolio's public signup: requiring any authenticated Firebase user is insufficient for this private gift. Restrict authorized identity and test an unrelated account.

The revised roadmap starts with route isolation and a walkable room using only non-personal public placeholders. Phase 2 first deploys recipient authentication, exact-UID Storage rules and bucket CORS, verifies denial with fixtures, and only then permits real personal-media uploads and builds the timeline. Media uses SDK getBlob/getBytes or an identity-verifying API route, never getDownloadURL token URLs. Load current media as needed and prefetch only the next room; retain loaded textures/videos unless device tests show memory problems. Phase 3 adds hearts/secrets and the letter; Phase 4 covers personal content and manual device/release evidence.

These notes were written during initial setup. Per the user's subsequent adjustments, research and plan-check are now disabled and final verification is manual real-device testing. Do not launch more research or checker/verifier agents from these historical notes.

### Confidence and Open Research

High confidence in installed versions and identified source boundaries. Concrete route/provider and authenticated media implementation decisions remain for planning. Unknown: deployed Storage rules, Firebase account/domain configuration, Vercel domain ownership, actual media sizes, and phone performance. Do not mark any of these as tested.

### Sources

- Next.js proxy: https://nextjs.org/docs/app/api-reference/file-conventions/proxy
- Firebase Storage conditions: https://firebase.google.com/docs/storage/security/rules-conditions
- R3F performance: https://r3f.docs.pmnd.rs/advanced/scaling-performance
- Browser autoplay: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay

### Implementation Decisions Still Needed (No Research Step)

Phase 1 planning should settle provider/style isolation, subdomain/preview rewrite cases, and collision/touch controls using public placeholders. Phase 2 planning settles account/session boundaries, recipient-only Storage rules, CORS, and SDK/API media delivery. Real-device playback and memory observations drive later verification and any eviction work.
