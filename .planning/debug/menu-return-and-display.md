---
status: resolved
trigger: Assisted reveal traps user on reward screen; video display overlaps gold painting and red ornament.
---
# Scope
Audit inline hints, assisted reward -> resume, solved reward -> replay, close/reopen, keepsake persistence, Escape and gallery/menu exits across quiz/puzzle/box. Keep WASD/joystick primary and shortcuts only inside Hint.

Confirmed: assisted finish uses the same terminal outcome branch as solved, so no resume/replay path exists. Puzzle reveal also replaces current tile progress with solved tiles. Separate earned keepsakes from current attempt; resume preserves progress and replay resets only that activity.

Confirmed spatial overlap: adventures video x=-5.7,z=-32 spans z=-33.4..-30.6; moving-painting x=-5.72,z=-33 spans into it, further protruding after swing. Move painting away on the same wall with tested clearance. Async video map null -> texture can retain a flat material shader; remount material when actual texture arrives and verify decoded video on the 3D surface.


## Resolution and verification
Source commit: see fix(gift): restore game return paths and separate video display.
- Assisted rewards offer Back to the game; completed rewards offer Play again. Earned keepsakes survive either action. Puzzle assistance preserves tiles.
- Inline hints toggle closed without ending games. Reward action renamed Show my keepsake with clear explanation.
- Painting moved to z=-35.5, clear of the video. Async video material remounts when its texture arrives.
- 31 automated tests pass; targeted lint, TypeScript and production build pass.
- Production browser: quiz hint/hide, assisted return at question 2, complete, replay at question 1 and collection persistence passed. Puzzle hint/hide and exact tile arrangement after assisted return passed. Box hint/hide, assisted return and Escape to gallery passed. Natural box replay covered by state tests.
- Actual 3D video visibly renders the purple/mint synthetic clip; adjacent painting is separate. Screenshot: gift-display-fixed.png in the task visualization folder.
- WASD/joystick defaults and Hint-only shortcuts retained. No physical-device or live private-release claims added.
