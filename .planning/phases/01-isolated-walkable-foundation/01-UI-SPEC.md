# Phase 1 UI Contract

**Source:** Approved brief and Phase 1 decisions. Inline planning contract, not a research deliverable. No research or checker agent run. Scope is the placeholder foundation.

## Experience

Bright playful low-poly first-person room, one doorway and small safe landing. Generic title "A little world for you" and Enter. No recipient name, personal imagery/letter, credentials, login fiction, public navigation link, or portfolio shell.

## Visual System

Defaults within approved implementation discretion: cream background #FFF6E8, lavender wall #C9B6ED, mint #C8E6D0, coral accent #F16D65, dark plum text #34263D. Dark text on pale panels; avoid small white text on coral. Installed Geist sans/system fallback, no new network fonts. Body 16px, secondary >=14px, responsive entry title 32-48px. High-contrast controls, visible focus, panel corners around 16px, spacing in 8px increments. Scope every token/override to gift.

## States

- Bundle loading: indeterminate; scene asset progress: actual loaded/total; Enter only when ready.
- Desktop: reticle, WASD/look/E hints, Pause/Sound. Esc/unlock shows Resume; lock denial offers fallback/retry.
- Touch: lower-left joystick around 96px footprint, independent right-half look region, >=44px Interact, safe-area Pause/Sound controls.
- Inspecting: readable synthetic DOM content, Close, paused movement, focus management, explicit Resume if pointer lock needs a gesture.
- Error/WebGL unavailable/context lost: readable message, Retry/reload, reset controls; no blank canvas.

## Responsive and Input

100dvh with fallback, safe-area insets, portrait and landscape; no forced orientation. Separate joystick/look pointer IDs; rotation/cancel/focus loss resets input. >=44px tap targets and keyboard entry/close/resume. touch-action:none only in gameplay input regions; keep reading panels and public pages usable. No touch pointer-lock dependency; support hybrids.

## Motion and Sound

Damped movement, bob <=0.025 units, FOV kick <=2 degrees. Reduced-motion disables bob/FOV effects. Procedural footsteps after a gesture and actual movement only; mute available, audio failure non-fatal. Music/confetti deferred.

## Manual Acceptance

Initial render/hydration, desktop unlock/resume, simultaneous touch movement/look, rotation/cancel, overlays, safe areas, missing assets and unsupported WebGL. Record actual device/browser observations in 01-MANUAL-CHECKS.md; emulation is not device evidence. Full iOS/Android/laptop release acceptance remains Phase 4.
