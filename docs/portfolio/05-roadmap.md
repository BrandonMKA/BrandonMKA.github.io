# 05 — Delivery roadmap
**Version:** 1.3 | **Status:** planned

No fixed launch date; estimates are intentionally omitted pending audit. Each work package is a substantial coherent deliverable. Gates are evidence-based. All packages initially Not started.

| Phase / package | Deliverable | Depends on | Requirements / gate |
|---|---|---|---|
| P0 / WP-0.1 | Audit repo, build, routes, dependencies, deployment, assets and content; record baseline tests (screenshots waived by owner); create branch | None | R-18, R-19 / G0 |
| P1 / WP-1.1 | Design system, typography, tokens, responsive app shell, accessible components, desktop/mobile prototype | G0 | R-01,03,11,12,18 / G1 |
| P2 / WP-2.1 | Portrait-led homepage, intro, selected work, experience highlights, capabilities, contact footer | G1, approved portrait | R-02,04,07,08 |
| P2 / WP-2.2 | Navigation and all core routes, About/Experience/Contact/résumé | WP-2.1 | R-03,07,08,14 / G2 |
| P2 / WP-2.3 | Visual refinement: cohesive hero, typography, navigation, spacing and representative pages; owner visual acceptance | WP-2.2 | R-01,02,03,11,12 / G2a |
| P3 / WP-3.1 | Work index, filters, list/grid, case study template, migrate verified project content and images | G2, G2a, content audit | R-05,06,10,24 / G3 |
| P4 / WP-4.1 | Motion system, entrance, transitions, parallax, magnetic controls, project previews and menu | G3 | R-09,11,12,13 / G4 |
| P4 / WP-4.2 | Content hierarchy, consolidated navigation, featured showcases, learning lab, asset readiness | WP-4.1 | R-01,03–08,10,18 / G4b |
| P5 / WP-5.1 | Accessibility, responsive/browser QA, performance, security, SEO, regression tests | G4, G4b | R-11–14,17–19 |
| P5 / WP-5.2 | Cloudflare preview, free-plan verification, local assets, DNS plan, rollback rehearsal | WP-5.1 | R-15,16,19 / G5 |
| P6 / WP-6.1 | Owner-approved domain purchase, DNS/TLS, production deployment and smoke tests | G5, owner approval | R-08,14–16,19 / G6 |
| P7 / WP-7.1 | Assistant UI, public knowledge corpus and local retrieval with source links | G6 | R-20,21,23 |
| P7 / WP-7.2 | Optional free AI provider/Worker, abuse controls, quotas, fallback and evaluation | WP-7.1, verified free services | R-21–23 / G7 |
| P8 / WP-8.1 | Assistant case study, maintenance docs, operational verification | G7 or local-only decision | R-06,18 / G8 |

## Gate criteria
G0 audit accepted, baseline commands and failures recorded. G1 owner approves visual prototype and portrait plan. G2 core pages and mobile navigation work. G2a owner accepts refined visual direction on desktop/mobile before further expansion. G3 verified content and case study template complete. G4 motion works without degrading reading, touch or accessibility. G4b owner accepts content hierarchy and verifies public-facing claims and assets. G5 release candidate passes mandatory checks; preview and rollback tested; no recurring costs beyond domain. G6 owner approves release; custom domain HTTPS, deep links, PDF and contact smoke tests pass. G7 assistant groundedness, security, quota and failure tests pass; free-tier safeguards verified or AI stays disabled. G8 docs, handoff and maintenance schedule accepted.

## Critical path and dependencies
Audit → visual approval → core pages → visual refinement → case studies → motion → release QA → hosting preview → domain/release → assistant. Portrait and content preparation can run in parallel with audit and design. Motion foundations may be introduced earlier, but final choreography and performance are verified after layouts stabilize. Domain may be purchased earlier only by owner choice. Assistant is never a dependency of initial release.

## Change control
New scope receives an ID, impact assessment (cost, time, accessibility, security), owner decision if material, and updated requirements/tests. Do not split packages into dozens of artificial steps; use subtasks internally and record meaningful milestones.
