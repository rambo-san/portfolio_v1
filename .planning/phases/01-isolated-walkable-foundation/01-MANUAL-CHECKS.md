# Phase 1 Acceptance Evidence

Only synthetic placeholders are used. Authentication and personal media are Phase 2 work.

| Check | Status | Evidence |
|-------|--------|----------|
| Local /gift initial HTML and neutral/noindex metadata | Pending | |
| Gift host root rewrite, query and no double prefix | Pending | |
| Spoofed surface header on public route | Pending | |
| Static fixture/API exclusions | Pending | |
| Portfolio /, login, arcade, newui, newuiv2 | Pending | |
| Wedding path and host rewrite | Pending | |
| Hydration and public/gift cross-navigation | Pending | |
| Room walls, doorway, corners, floor and landing | Pending | |
| Desktop enter/WASD/look/E-click/Esc/resume | Pending real laptop | |
| Two-finger move/look, portrait and landscape | Pending real phone | |
| Pointer cancellation, rotation and background/resume | Pending real phone | |
| Overlay focus and input reset | Pending | |
| Sound mute, blocked audio, reduced motion | Pending | |
| Asset failure, unsupported WebGL, context loss and retry | Pending | |
| Vercel preview and production DNS/HTTPS | Pending external access | Phase 4 release check |

## Rendering tradeoff

The root layout/metadata now read the internal request-surface header, making presentation request-dependent. Gift requests skip portfolio config fetch, Providers and SiteLayout; public requests retain their existing branch. This is layout isolation, not authentication.

## Human checkpoint

Record the actual device/browser, date, observed behavior and issues before approving. Browser automation/emulation is not real-phone acceptance. No production deployment has been performed.
