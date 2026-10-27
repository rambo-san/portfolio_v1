---
phase: 01-isolated-walkable-foundation
plan: "01"
subsystem: routing
tags: [nextjs, gift, isolation]
key-files:
  created: [src/app/gift/page.tsx, src/app/gift/layout.tsx, src/app/gift/gift.css, src/components/gift/GiftExperience.tsx, public/gift/placeholders/memory-card.svg]
  modified: [src/proxy.ts, src/app/layout.tsx]
metrics:
  completed: 2026-10-27
---

# Plan 01-01 Outcome

Isolated gift request presentation and synthetic placeholder entry are implemented. Root layout and metadata read an overwritten request-surface header; gift requests skip public config lookup, Providers, SiteLayout, theme injection and personalized metadata. Public branch preserved. Scoped gift CSS, neutral/noindex metadata, public SVG fixture, and full-page exit provided.

## Task Commits

| Task | Commit |
|------|--------|
| Routing and root isolation | 25205f7 |
| Scoped placeholder entry | 8ef7b37 |

## Validation

- Baseline and post-change TypeScript: passed with no errors.
- Targeted new gift/proxy lint: passed. Root-layout lint reports three pre-existing React purity errors from Date.now favicon cache busting; these expressions are unchanged.
- Local /gift: HTTP 200, gift HTML data attribute, neutral title, noindex, no SYSTEM_READY shell content.
- Synthetic fixture: HTTP 200. Gift-host API upload GET preserves 405 rather than rewriting to app page.
- Initial concurrent hot-reload requests briefly returned 500, then /gift returned 200 on repeat. Continue checking stable presentation in subsequent plan.
- Custom Host checks through Node fetch did not exercise host routing reliably; real host-header matrix and browser hydration checks remain pending, not falsely passed.

## Deviations and Limits

Request-dependent root layout is deliberate to avoid moving every existing route. Exit uses a full document navigation so a gift shell cannot persist when returning to portfolio. No auth/Storage/personal data added. Actual preview/domain/device verification remains pending.

## Self-Check: PASSED

Changed and created files exist and task commits are present. Local entry renders. Manual host/browser/release evidence remains explicitly pending and will be continued in Phase 1 integration checks.
