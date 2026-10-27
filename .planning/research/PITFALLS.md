# Pitfalls Research

| Risk | Early signal | Prevention / phase |
|------|--------------|--------------------|
| Public personal media | Public Blob/download token URL or personal content under public/ | Phase 1 public placeholders only; Phase 2 first deploy UID-specific rules/CORS and test fixture denial before real uploads; SDK getBlob/getBytes or verifying API only |
| Ordinary portfolio users access gift | Rule checks only request.auth != null | Match recipient's specific UID and test unrelated user at the start of Phase 2 |
| Theme and loader bleed | Gift inherits root providers and CSS | Inspect server and hydrated render, route-scoped boundary/styles; Phase 1 |
| Lost/stuck mobile input | Rotation, multi-touch, pointercancel, overlay transitions | Explicit input reset and pointer ownership; Phase 1 |
| Room tunneling | Large frame delta or doorway seams | Clamp simulation delta/substeps and test AABB doorway movement; Phase 1 |
| Browser blocks media | play() rejects or audio stays silent | Enter gesture, muted playsInline videos, visible play fallback; Phase 2 |
| Phone memory problems | Actual device test shows crashes or poor responsiveness | Initially retain loaded media and prefetch next room only; introduce room eviction/backtrack reload only with device evidence |
| Unreachable letter | Hearts gate same path as finale | Zero-heart end-to-end check; Phase 3 |
| Client-bundled private letter | Letter text in static rooms.ts | Establish private access in Phase 2 and protect letter delivery in Phase 3; Phase 1 uses no personal text |
| Birthday deployment surprise | Preview works, production host/session/media fails | Same-project domain setup and fresh-device production test; Phase 4 |

Browser media source: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay . Treat blocked playback as expected recoverable behavior; a gesture is not a promise every later playback will succeed.

Storage rule source: https://firebase.google.com/docs/storage/security/rules-conditions . Account-scoped rules are supported, but deployed rules, CORS, and concrete media delivery still need verification.
