# 06 — Verification, release and operations plan
**Version:** 1.0 | **Status:** planned; no tests executed

## Traceability matrix
| Test ID | Requirements | Verification / pass condition |
|---|---|---|
| T-01 | R-01,02,04 | Owner reviews desktop/mobile design and actual portrait; no placeholder published |
| T-02 | R-03,07,08 | Navigate all pages, résumé opens, links work, claims verified |
| T-03 | R-05,06,10,24 | Filters/list/grid, empty state, direct case study links, content and media review |
| T-04 | R-09,11 | Motion desktop/touch; no blocked scrolling, stale overlays or horizontal overflow |
| T-05 | R-12 | Automated axe or equivalent plus manual keyboard, focus, contrast, screen reader and reduced-motion checks |
| T-06 | R-13 | Mobile Lighthouse on home/work/case study (record environment and median of 3 runs); monitor field metrics if available |
| T-07 | R-14 | Titles, metadata, sitemap, canonical, direct routes, 404 and indexability |
| T-08 | R-15 | Network log with GitHub domains blocked; core pages/assets/PDF remain functional |
| T-09 | R-16 | Owner reviews free plan, no overage/billing and domain price; evidence redacted |
| T-10 | R-17,18 | Secret scan, dependency review, security headers, reproducible build and documentation |
| T-11 | R-19 | Preview, CI, release approval, rollback rehearsal and production smoke |
| T-12 | R-20 | Assistant opens on click, focus handled, close/escape, responsive, no content obstruction |
| T-13 | R-21,23 | Curated supported/unsupported/adversarial question set; approved facts only, valid links, privacy disclosure |
| T-14 | R-22,23 | Rate limit, quota, abuse, timeout, provider failure, secret isolation and local fallback; no charges |

## Test environments
Desktop Chrome/Firefox/Safari where available; mobile Safari/Chrome or emulation plus actual device where available. Viewports 320, 375, 768, 1024, 1440px; keyboard-only, touch, reduced motion, slow network and disabled third-party requests. Record actual coverage and limitations, not inferred passes. Run unit, integration and E2E commands confirmed by audit. For field performance, report unavailable until sufficient real traffic exists.

## Release checklist
- [ ] All mandatory requirements mapped to passing evidence or approved exception.
- [ ] Verified content, portrait, public contact details and résumé approved.
- [ ] CI clean; preview reviewed; no secrets or confidential files.
- [ ] Hosting plan free, approved domain quote, DNS records backed up.
- [ ] Production release commit/tag recorded; prior deployment available for rollback.
- [ ] HTTPS, redirects, direct routes, 404, assets, PDF, contact and mobile smoke verified.
- [ ] Old site preserved until cutover confirmed; search metadata updated.
- [ ] Tracker, release notes and known limitations updated.

## Rollback and maintenance
If severe navigation, content, privacy, cost or availability failure: disable assistant if implicated; restore last known good deployment through host rollback or redeploy tagged commit; restore prior DNS if required; smoke test; document incident. Do not claim instantaneous DNS propagation. Monthly or before job search: check links, résumé, content accuracy and dependencies. Before domain renewal: verify registrar quote and auto-renew preference with owner. Before provider changes: revalidate free limits and fallback. Maintenance cadence is proposed, not a scheduled automation.

## Evidence format
Test ID | date | commit | environment | command/manual steps | expected | actual | pass/fail/blocked | evidence path | follow-up. Keep evidence free of secrets and unnecessary personal data.

## Revised homepage motion acceptance (D-18)
Verify hero leads directly to introduction on desktop/mobile, no scrolling name banner or obsolete pause button, portrait parallax remains bounded and reduced-motion mode is static. Persistent animation pause requirements apply only if persistent effects are introduced later.

## Route transition regression (D-19)
Check homepage to Work, project detail, About, Contact and menu routes; old content stays until covered, destination starts at top under cover; back/forward, rapid clicks, hash links, modified clicks, reduced motion and focus. Confirm no stuck curtain or duplicate welcome. Record actual browser results.

## D-20 transition acceptance
In addition to D-19 checks, inspect curved edge at desktop and mobile widths, no uncovered frame at route swap, destination label timing, no stale label/curtain after rapid navigation, history scroll restoration, and actual frame pacing in browser performance tools. Owner compares subjective motion with reference.

## D-21 scroll and spacing acceptance
Test coarse wheel, precision trackpad, touch, keyboard, scrollbar dragging, nested scroll and PDF, anchor links, reduced motion and route interruption. Confirm no competing momentum after navigation, no overscroll trap, no horizontal overflow and no clipped content at 320–1440px. Owner reviews compact density on all core pages.

## D-22 guided scroll acceptance
Test single wheel/trackpad gesture, no unintended double chapter skip, reverse direction, long work and experience sections, final footer, rail jump/toggle, pointer/keyboard interruption, reduced motion and touch, route navigation, and no added whitespace/overflow. Verify free mode and other routes. Record actual browser evidence.

## D-23 acceptance (supersedes D-22 guided tests)
Verify continuous trackpad and wheel scrolling, no forced snapping or chapter rail, natural reverse scrolling, passive section movement without competing reveals, moderate spacing, touch and reduced motion, route cancellation and no clipping. Record actual browser evidence.

## G4b content and navigation verification
Check direct /contact and /experience URLs, anchor arrival and focus, desktop/mobile contact on every page, Lab links, three showcase images, About chronology, résumé, no missing photo placeholders or unsupported demo claims. Owner verifies content and approves visual rhythm. Prior route tests updated to redirect expectations.

## D-25 visual and content regression
Verify hero readability, full-width chapter bands, 320px to wide desktop widths, light/dark contrast, logo/navigation fit, image aspect ratios, three featured projects and four catalog cases, F1 architecture graphic and source link, no empty gallery, direct case URL, filters, keyboard/hash navigation, reduced motion, native coarse-wheel/precision scrolling, curtain fully clears viewport, back/forward, rapid route changes. F1 audit observations must remain qualified and the public release must not be implied. Owner reviews screenshots when available.
