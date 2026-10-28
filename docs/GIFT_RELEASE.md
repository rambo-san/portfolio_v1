# Gift Release Evidence

**Date:** 2026-10-27
**State:** All feature source and synthetic preview implemented; real private release prerequisites outstanding.

## Verified locally

- TypeScript and targeted gift/proxy/scripts lint pass. Root layout retains three pre-existing Date.now purity lint errors; no unrelated cleanup.
- Production build compiles and generates all existing routes successfully.
- Sixteen meaningful tests pass: walls/corners/door seam/floor boundaries/large deltas, exact private path/manifest checks, complete zero-heart main route, twenty unique hearts, bonus door locked/unlocked, bounded nearby video schedule.
- Production HTTP regression: gift root/host 200, unconfigured gift closed with no preview button, spoofed surface header on /login rejected as presentation override, home/login/arcade/newui/newuiv2/wedding 200, fixture 200 and upload API GET 405 preserved.
- Home initial 21 script references contain neither gift-scene nor gift-gate signatures.
- All 56 production JS chunks across the entire portfolio sum to 4,524,663 bytes raw / 1,425,437 bytes gzip. All built static media/fonts add 761,912 bytes. Synthetic gift fixtures add 43,997 bytes. This conservative whole-build upper bound is below 10 MiB before personal media; not a fabricated network/FPS measurement.
- Six synthetic WebP photos: 512x640, 5,514-5,844 bytes each. Synthetic H.264 clip: 640x360, 8 seconds, 9,286 bytes. Media audit script passes.
- DPR capped 1.5, no realtime shadows, plants/leaves and twenty hearts instanced. Only current/next room media loaded, previous cache retained. No room eviction added without device evidence.
- Stable production browser walkthrough crossed all five chapters and reached/opened the letter with zero hearts. Close/Resume and immediate Reveal full letter worked. In-app browser pointer-lock denial falls back to drag look.
- Earlier browser asset-failure test showed recovery UI and successful Retry after restoring the synthetic fixture.

## What is not verified

- Her actual Firebase account/UID or sign-in.
- Live bucket UID rules, CORS, recipient success and anonymous/unrelated denial. Scripts/templates exist; no credentials were available to deploy or validate them.
- Actual private photo/video/letter/music content; none supplied and none uploaded.
- Existing Vercel project/domain ownership, gift DNS/HTTPS, exact birthday deadline or real production deployment.
- Final full private journey on real iOS Safari, Android and laptop. User accepted Phase 1, without device/browser details. Browser automation is not a substitute for physical-device evidence.

## Ready tools

See [GIFT_SETUP.md](GIFT_SETUP.md). Generate exact-UID rule/CORS snippets, verify a synthetic access fixture, then and only then upload personal content. Generate the private content template with `node --experimental-strip-types scripts/gift-content-template.mjs` after setting the actual UID. Validate resized media with `node scripts/gift-check-media.mjs PATH`. Never commit tokens or personal files.

Development preview: http://localhost:3000/gift (synthetic only). Production is closed unless recipient/live-rule configuration is explicitly set; local production demo was tested with a temporary process-only allow-demo flag. No Vercel deployment was performed.

Final privacy-cache audit adds three passing race/lifetime cases: deduplicated downloads, URL revocation on sign-out, rejection of late work after reset, and preservation of a fresh retry when an old request rejects. Scene retry clears failed image-loader entries and stale private bytes; this is error recovery, not speculative room eviction.

Responsive follow-up (2026-10-28): the synthetic entrance fits a 390x844 portrait viewport. Multi-touch input simulation is unsupported by this in-app browser; no multi-touch pass is claimed. Temporary viewport/touch emulation overrides were reset. Real phone testing remains required.

## Modern gallery and games follow-up (2026-10-28)

Added concrete/walnut architecture, deep beveled frames, track fixtures, bounded warm exhibit lighting, gallery UI, optional quiz console/photo puzzle/memory-clue box, session keepsake collection and protected game-manifest validation. No new third-party packages, external textures/fonts, cloud saves or personal uploads. Existing private-release gates remain open.

21 developer tests currently pass, including five new game/schema tests covering legacy manifests, private-path/reference rejection, retries, puzzle shuffling/swaps, arbitrary clue discovery order, correct box answers, explicit assisted completion, reward idempotence and fresh-session reset. TypeScript and targeted gift lint pass. Final combined build/browser results are recorded in Phase 6 verification. Desktop screenshots and responsive viewport checks supplement, but cannot replace, final private iOS/Android/laptop acceptance.

Latest follow-up build after console artwork: 61 JS chunks across the entire portfolio, 4,546,855 raw bytes / 1,433,857 gzip bytes; all built static media/fonts 761,912 bytes; synthetic fixtures 43,997 bytes. This is a conservative build-size bound, not a measured transfer or phone FPS claim. Final production build, TypeScript, targeted lint and 21 tests pass. HTTP Host routing verified with native HTTP requests (gift and wedding); unconfigured production stays closed and surface-header spoofing does not select gift. Temporary production verification servers were stopped; development remains on :3000.


Navigation/control repair: 2026-10-28 — M or Map opens full map/hints; R recenters the view. Live mini-map shows current position/facing, room route and activity/clue markers. Full map guides to selected destinations and offers recovery to the current room entrance without resetting progress or bypassing the locked bonus room. Fixed fresh-resume input loss, stale drag capture/no-button motion, bounded camera look, central-route obstructions and fixture/frame/stand/corridor anomalies. Quieter neutral wood/lighting reduces the rustic appearance. 26 tests, type/targeted lint and final build pass; native browser movement/drag/recenter/recovery and portrait/landscape layouts checked. Physical multi-touch testing remains pending. Existing private-release gates are unchanged.

Simple visit update (2026-10-28): Previous/Next room and visible memory/activity buttons are the default navigation; users can click/tap the exhibits directly and drag to look. Entry requires no pointer lock prompt. Closing a viewer returns directly to the gallery. The compact map opens a direct room picker with a contextual hint; walking and extra controls are optional under Menu -> More options. Stable browser verified the full letter journey with zero hearts and no completed games, direct photo/quiz opening and a phone-sized layout. 26 tests, type/targeted lint and final build pass. This supersedes earlier descriptions of M/R, joystick and waypoint guidance as the primary flow.

User clarification (2026-10-28): walking is the core gift experience. WASD and phone joystick are restored by default; the photo/game/clue shortcuts and Previous/Next panel are hidden inside Hint. This supersedes the earlier default room-button flow. Browser verified WASD movement, joystick rendering under touch emulation, hidden helper panel, Hint room shortcut and Hint photo opening. Build/type/lint and 26 tests pass. Actual phone multi-touch remains manual.
