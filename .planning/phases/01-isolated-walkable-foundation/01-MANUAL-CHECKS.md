# Phase 1 Acceptance Evidence

Only synthetic placeholders are used. Authentication and personal media are Phase 2 work.

| Check | Status | Evidence |
|-------|--------|----------|
| Local /gift initial HTML and neutral/noindex metadata | Passed local HTTP/browser | 2026-10-27; dev :3000 and production :3100 returned 200 and gift shell/noindex; hydrated room visible without public shell |
| Gift host root rewrite, query and no double prefix | Passed local production | Explicit Node http Host header gift.localhost:3100; root/?review=1 and /gift returned gift shell/200, unknown path returned gift shell/404 |
| Spoofed surface header on public route | Passed local production | /login with x-app-surface:gift still returned portfolio shell/200 |
| Static fixture/API exclusions | Passed local production | Gift-host SVG 200, /api/upload GET 405 unchanged |
| Portfolio /, login, arcade, newui, newuiv2 | HTTP regression passed | Production responses 200 and no gift surface marker; full visual feature walkthrough remains manual |
| Wedding path and host rewrite | HTTP regression passed | Wedding host / returned 200 and wedding title, no gift shell |
| Hydration and public/gift cross-navigation | Gift hydration observed; cross-navigation manual pending | Initial entry and 3D scene visible in in-app browser; exit deliberately full-loads / |
| Room walls, doorway, corners, floor and landing | Pure collision tests passed | 7/7 Node tests; actual laptop/phone walkthrough still requested |
| Desktop enter/WASD/look/E-click/Esc/resume | Browser partial passed; real laptop pending | In-app browser denied pointer lock; explicit drag fallback entered, W approached, E opened memory, Close focused resume. Native pointer lock needs real laptop |
| Two-finger move/look, portrait and landscape | Pending real phone | Shared input implementation and touch layout observed via explicit touch-mode toggle; no real-phone or simultaneous-touch claim |
| Pointer cancellation, rotation and background/resume | Pending real phone | Independent pointer capture/reset paths implemented; real-device verification outstanding |
| Overlay focus and input reset | Browser partial passed | Inspect Close focused, close returned to paused/resume; full keyboard/phone acceptance pending |
| Sound mute, blocked audio, reduced motion | Implemented; manual pending | Procedural footsteps after gesture only, distance-driven, mute control, reduced-motion branch |
| Asset failure and retry | Passed browser test | Temporarily renamed synthetic SVG only; reload showed recovery UI. Restored SVG and Retry returned to ready room. Asset restored unchanged |
| Unsupported WebGL and context-loss recovery | Implemented; device test pending | Capability check, context-loss input pause/unmount and Retry. Hot-reload interruption recovered with Retry; not a hardware fault test |
| Vercel preview and production DNS/HTTPS | Pending external access | Phase 4 release check |

## Rendering tradeoff

The root layout/metadata now read the internal request-surface header, making presentation request-dependent. Gift requests skip portfolio config fetch, Providers and SiteLayout; public requests retain their existing branch. This is layout isolation, not authentication.

## Human checkpoint

Record the actual device/browser, date, observed behavior and issues before approving. Browser automation/emulation is not real-phone acceptance. No production deployment has been performed.

## Developer Checks (2026-10-27)

- `npm run build`: production compile/type/page generation passed. Temporary production server :3100 used for route checks and then stopped; dev :3000 kept running.
- `npm exec tsc -- --noEmit`: passed.
- `npm exec eslint -- src/components/gift src/app/gift src/proxy.ts`: passed. Root layout's three pre-existing Date.now purity errors are unchanged and recorded separately.
- `node --experimental-strip-types --test src/components/gift/collision.test.mjs`: 7/7 passed. Node module-type inference notice only; no new test dependencies.
- No auth/Storage/private-media implementation or personal uploads. Only locally authored synthetic SVG/geometry/text.

## Review URLs

- Laptop: http://localhost:3000/gift
- Phone on this machine's Wi-Fi network: http://192.168.1.49:3000/gift (Wi-Fi address observed 2026-10-27; firewall/network reachability from a phone has not been verified).
- No Vercel deployment or domain/DNS change performed.
