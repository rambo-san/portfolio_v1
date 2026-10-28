---
phase: 06-memory-games
plan: "02"
status: implemented
---
# Memory clues, keepsake box and release integration
Production commits: 40b222c (game foundation and integrated activities), 330f87f (private authoring template/docs), 5784aec (session choices, focus, layout and furniture fixes), fbd308d (original console artwork).

Implemented optional protected games manifest with legacy compatibility, five synthetic MCQs, 3x3 tap/keyboard swapping puzzle, three discoverable clue plaques, memory-clue box, optional rewards and paused keepsake collection. Close/Skip preserves session progress without completion; Reveal labels assisted. Sign-out unmounts all game state and existing private cache invalidates pending media. Letter and main navigation remain independent of all game state.

Evidence: 21 tests, TypeScript/targeted lint and combined production build pass. Production browser completed quiz and photo puzzle, retained reopened progress, saved/read clues 2 and 3, showed missing-clue feedback and assisted box reward, reopened collection and reached letter. Correct full three-clue box solve is covered by pure state tests; no fabricated full private phone journey. Portrait and landscape screenshots saved in task visualization folder. New schema tests reject token/URL/cross-UID media paths, duplicate IDs, bad answers/references and custom plaque IDs that do not match world config.

Plan adjustments: activities share a lazily loaded GameViewer rather than separate tiny UI files, so overlay/private image lifetime and assistance semantics are consistent. CSS lives at src/app/gift/gift.css. Full box source was integrated atomically with the foundation; second plan completed authoring/integration and verification. No packages or personal media added. Live UID rules/CORS, actual content and physical-device release gates remain open.
