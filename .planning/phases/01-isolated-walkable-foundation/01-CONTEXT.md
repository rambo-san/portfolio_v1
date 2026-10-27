# Phase 1: Isolated Walkable Foundation — Context

**Captured:** 2026-10-27 from the supplied brief, subsequent roadmap adjustments, and explicit approval to plan Phase 1. This records existing user decisions; no new discuss/research step is required.

<domain>
Deliver `/gift` as an independent placeholder-only experience inside the existing Next.js app. One bright procedural first-person room, a doorway, desktop and touch controls, loading/recovery UI, and safe movement are the complete phase scope. Final personal-media authorization belongs to the start of Phase 2.
</domain>

<decisions>
### Locked Decisions

- **D-01:** Phase 1 uses only clearly non-personal placeholders under `public/gift/placeholders/`. No personal photo, video, name, letter, credentials, or uploads. Existing wedding/avatar/uploads assets are not placeholder sources.
- **D-02:** Same repository/Vercel project; `/gift` locally/previews and `gift.<domain>` rewrite support. Preserve existing portfolio/wedding routes and static/API handling. Production domain provisioning is not a prerequisite for local Phase 1 work.
- **D-03:** Gift must render without portfolio navigation, footer, loader, global game effects, theme initialization, or personalized portfolio metadata, including on first server render and after hydration/navigation.
- **D-04:** Bright playful low-poly first-person room built in code, approximately 12×12 units, with a real doorway and simple AABB walls/floor boundaries; no physics engine or avatar.
- **D-05:** Desktop controls are WASD, mouse look with user-initiated pointer lock, E/click interaction, and Esc unlock; do not move while paused or reading an overlay.
- **D-06:** Phone controls are a left joystick, right-half drag look, and tap interaction; simultaneous pointers, portrait/landscape, cancellation, focus loss, and safe-area insets must work.
- **D-07:** Smooth acceleration/damping, subtle head-bob/FOV response and footsteps; gentle stopping near an interaction without losing the ability to move away.
- **D-08:** Loading progress, retryable failures, unsupported-WebGL state, and explicit Enter/resume controls. Enter is also the initial gesture for procedural audio where available; blocked sound never prevents entry.
- **D-09:** Research, plan-check, automated verifier, and Nyquist off; coarse sequential plans. Manual final real-device acceptance, with no fabricated device/deployment evidence. No Day 1-6 schedule; cut order only if blocked.
- **D-10:** Start Phase 2 with recipient authentication, exact-UID Storage rules, bucket CORS, and fixture-based authorization verification before real personal-media uploads. Private delivery must use signed-in SDK getBlob/getBytes or an identity-verifying API, never getDownloadURL token URLs. Lazy-prefetch only the next room; cache loaded media and add room eviction only if device evidence requires it. Phase 1 establishes no auth, private Storage, or room-eviction machinery.

### Implementation Discretion

- Exact playful palette and procedural decorations, within readable contrast and bright low-poly style.
- Local controller constants, scoped styling, file boundaries, and recovery presentation.
- Use minimal root/proxy integration changes rather than relocating all existing routes.
- Non-personal synthetic fixture artwork and procedural step sounds are sufficient.
</decisions>

<specifics>
Root `src/app/layout.tsx` currently fetches config and injects theme before wrapping children in Providers/SiteLayout. Nested route layout alone cannot isolate the gift. Proxy can mark the internal request surface; root layout/metadata can use that marker to bypass portfolio configuration/providers for `/gift`. Overwrite the marker from the actual route/host, never trust a client-supplied value. Scope gift CSS with an HTML data attribute and fixed gift viewport. Keep the root HTML shape consistent and verify rewritten paths do not cause a hydration mismatch.

Gift-only dynamic scene entry prevents gift Three.js imports from reaching portfolio routes. Existing unrelated 3D routes remain as they are. Use current installed packages; no framework upgrades.
</specifics>

<deferred>
AUTH-01..03, private Storage and CORS are Phase 2 first tasks. Multiple rooms, private media viewers/video playback and room prefetch are Phase 2. Hearts/secrets/personal letter/music are Phase 3. Real content, measured full-journey budgets and final production/device release acceptance are Phase 4. Phase 1's manual controls checkpoint does not replace that final verification.
</deferred>
