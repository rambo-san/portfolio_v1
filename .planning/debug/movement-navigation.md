---
status: resolved
trigger: User reports stuck movement, buggy panning, malformed lamp and missing navigation.
---
# Findings and plan
- Confirmed lamp aperture is a vertical circle at a horizontal cylinder end; fix orientation and use a complete diffuser face.
- Controller clears held keys on the next frame after resetVersion changes, so a fresh post-resume keydown can be erased. Move lifecycle cleanup to actual events; preserve new key presses.
- Drag capture can survive mode transitions; release it on pause/resize/cancel and reject stale-button motion. Bound and smooth look deltas.
- Main route contains central plinths. Move display furniture out of the centre lane, retain matching collisions and add explicit room-entry recovery/recenter.
- Add live mini-map, facing marker, selected destinations, room/activity/clue hints and a full navigation dialog. Update pose refs at frame rate, DOM markers at 10Hz; never rerender the scene on every map tick.
- Regression tests: fresh input reset, bounded look/pitch, straight zero-heart route, safe recovery positions, waypoint route and bonus restrictions. Browser: drag/cancel/resume, map open/close/hints, recovery, portrait/landscape, visual lamp inspection. Existing private-release gates remain untouched.


## Resolution — 2026-10-28
Source commits: 81e912c, 56eb4b6, f43cecd.

Confirmed source defects fixed: first resumed frame discarded all keys, including fresh post-reset presses; drag capture was not released across mode changes/resize and stale no-button motion was accepted; luminaire diffuser plane was perpendicular to its cylinder end; central plinths obstructed the natural route, stands intersected art/varied off-floor, wall frames floated away from walls and corridor ceilings were incomplete.

New input generations preserve fresh keydown events while dropping stale held keys. Look deltas reject invalid/warp values, are bounded and eased, pitch is limited, and R levels the view. Pointer capture ends on transitions/resize/cancel. Blocked axes stop retaining velocity. Stable camera/renderer option objects prevent unnecessary configuration churn (defensive stabilization, not a separately proven root cause). Display collision extents now match frame/video surfaces; the centre aisle is clear. Exact-UID/private-media/bonus restrictions remain intact.

Navigation: live pose/facing marker, current room, activity/clue symbols, selected destination/distance and waypoint bearing; full M/map dialog with room names, optional hints, recenter and current-room entry recovery. Pose updates use a ref; DOM marker updates are throttled to ~11Hz without frame-rate React rendering. Room selection guides, it does not teleport. Recovery cannot enter a locked bonus room or reset game/hearts progress.

Verification: 26 tests pass, including bounded invalid look data, stale/fresh key generation ordering, full straight centre-aisle zero-heart route, every recovery location and bonus restrictions, waypoint/bearing rules. TypeScript, targeted gift lint and final production build pass. Browser tested native keyboard crossing, map keyboard/button/select/open/close, current-room recovery followed by immediate movement, mouse drag and R recenter, plus portrait/landscape navigation/touch-control layouts. Multi-touch on physical phones remains unverified; no browser emulation pass is claimed as real-device acceptance.

Visual polish: neutral quieter walnut grain, less orange lighting, complete corridor ceilings, corrected lamp cap orientation, grounded stands and wall-mounted frame placement. Browser preview refreshed after development changes; temporary production :3100 process stopped, :3000 retained.
