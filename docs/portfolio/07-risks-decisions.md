# 07 — Risk, decision and issue registers
**Version:** 1.0 | **Status:** initial baseline

## Decisions
| ID | Status | Decision / rationale |
|---|---|---|
| D-01 | User direction | Dennis Snellenberg-inspired professional cinematic design, original implementation |
| D-02 | User direction | Personal portrait and broad professional identity; data engineering is future direction |
| D-03 | User direction | Data engineering visuals only when relevant to project |
| D-04 | User direction | Optional chatbot after foundational work |
| D-05 | User direction | Domain is only permitted recurring expense |
| D-06 | Proposed | Cloudflare Pages hosting, GitHub source retained; independent public access |
| D-07 | Proposed | Charcoal/stone/off-white/blue palette and editorial typography |
| D-08 | Proposed | Local search first, free AI behind Worker if verified; fail closed on quota |
| D-09 | Proposed | Keep current framework if audit supports; choose motion stack after prototype |
| D-10 | Proposed | Repo Markdown as source of truth; work-package tracking and release gates |

## Risk register
| Risk | Likelihood / impact | Mitigation | Owner |
|---|---|---|---|
| RK-01 Motion harms performance or accessibility | M/H | Budget, reduced motion, progressive enhancement, mobile tests | Developer |
| RK-02 Portrait or content delayed | M/M | Prototype placeholders only; request assets early; gate final publication | Owner |
| RK-03 Corporate firewall blocks domain or dependencies | M/H | Independent host, local assets, restricted-network tests; no guarantee | Developer |
| RK-04 Free provider changes limits or bills | M/H | Verify terms, no paid plan, hard cap, local fallback/disable | Owner/developer |
| RK-05 Confidential employer content or inaccurate claims | M/H | Owner review, sanitized examples, no private datasets | Owner |
| RK-06 Broken routes or DNS during migration | M/H | Preview, backup, direct-link tests, rollback | Developer |
| RK-07 Scope creep and fragmented implementation | M/M | Work packages, gates, change control | Owner/developer |
| RK-08 Chatbot hallucination, abuse or leakage | H/H | Grounded corpus, limits, injection tests, safe refusal, no secrets | Developer |
| RK-09 Domain unavailable or expensive renewal | M/M | Check availability and renewal quote; owner selects alternatives | Owner |
| RK-10 Copying reference design too closely | M/M | Original layouts, assets, wording and code | Developer |

## Open questions / issues
| ID | Status | Question / action | Needed by |
|---|---|---|---|
| Q-01 | Open | Confirm repo framework, branch, CI, routes, current live content | G0 |
| Q-02 | Open | Provide approved portrait and any additional photos | G1/G2 |
| Q-03 | Open | Confirm exact professional title, project list, dates, metrics, public links | G3 |
| Q-04 | Open | Confirm domain availability, registrar, registration/renewal price | G5/G6 |
| Q-05 | Open | Confirm Cloudflare account/free terms and deployment setup | G5 |
| Q-06 | Deferred | Decide assistant model/provider, limits, privacy and quota mechanism | G7 |
| Q-07 | Open | Finalize typography, palette, contact/location wording | G1 |

## Decision/change template
ID; date; status; context; options; decision; rationale; consequences; affected requirements/tests; approver. New decisions supersede old entries by ID. Issue template: ID; severity; observed behavior; reproduction; expected; environment/commit; owner; resolution; evidence.

## Decisions added 2026-12-12
- D-11 (owner): baseline screenshots waived; proceed with implementation. Runtime baseline remains unverified, not waived.
- D-12 (implementation proposal): retain React/Vite/JS and existing theme toggle; use semantic tokens and system sans-serif during prototype, no additional dependencies. Final typography and visual approval remain G1 items.
- D-13 (implementation): use native dialog for mobile navigation and retain existing routes until WP-2.2. Advanced motion remains WP-4.1.

## Verification issue — I-01
ESLint configuration load failure resolved in owner rerun; remaining two lint findings addressed by argument naming exemption and context/provider separation. Await clean lint/build evidence. No dependency changes.

- D-14 (provisional): use existing headshot in editorial homepage prototype pending owner approval; no external image or paid font. G1/G2 remain open. Static hero name pending motion package.

## D-15 — Visual refinement
Owner reported dissatisfaction after core-page prototype; insert WP-2.3 / G2a before case studies. Use dark editorial hero and minimal desktop navigation with full menu access, no external font service. Existing portrait provisional; design acceptance pending. No change to cost ceiling or chatbot sequencing.

## D-16 — Motion implementation
Use native CSS animations, IntersectionObserver and requestAnimationFrame instead of adding an animation library. Route arrival overlay is nonblocking; persistent marquee has pause control; pointer effects require fine mouse input and reduced-motion preference. Validate actual performance and motion behavior at G4/G5.

## D-17 — Welcome pacing
Owner requested longer, seamless welcome; use 3.8s coordinated first-homepage sequence with immediate skip and reduced-motion bypass. Supersedes original short welcome timing; no change to cost ceiling. Visual review pending.

## D-18 — Remove repeated name marquee (2026-12-14)
Owner feedback: too large and redundant with introduction. Remove continuous name banner altogether; preserve welcome and main hero name. Supersedes marquee portion of D-16 and R-02/R-09 baseline. No additional dependencies or cost; browser review pending.

## D-19 — Continuous route transition
Replace arrival-only sweep with retained-route cover/swap/reveal timeline (~1.06s). Use a single charcoal curtain and small BA mark. Preserve native router history, direct routes and reduced-motion fallback. Owner visual acceptance pending.

## D-20 — Curved destination-led transition
Owner requested Dennis Snellenberg contact-page motion quality. Replace flat curtain/monogram with original SVG curve, destination label and coordinated content movement. Native frame clock, no additional dependencies. Supersedes D-19 visual treatment; verify performance and continuity.

## D-21 — Scroll and spacing refinement
Owner requested smoother scrolling and less whitespace. Use modest desktop wheel interpolation with native fallbacks, compact spacing tokens and tighter content rhythm. No external dependencies. Precision input classification is heuristic; test physical mouse and trackpad before acceptance.

## D-22 — Guided homepage scroll
Owner explicitly requested section-to-section scrolling. Introduce opt-out guided desktop mode, bounded easing and chapter rail; long content remains scrollable, no mandatory snapping on case studies, mobile or reduced motion. Supersedes D-21 wheel-only behavior on homepage. Verify actual gestures before acceptance.

## D-23 — Continuous scrolling and balanced spacing
Owner rejected stop/start guided scroll; remove chapter wheel interception and rail. Use passive scroll-linked section movement, moderate whitespace and native precision input. Supersedes D-22. Contact consolidation is proposed, not yet approved. Browser review pending.

## D-24 — Content consolidation
Footer is primary contact destination, About includes career history, Lab is explicitly exploratory. Preserve /contact and /experience as client-side redirects. Existing images only; photographs deferred. No fabricated demo or project evidence. Owner visual/content review pending.

## D-25 — Approved cinematic editorial direction
Use typography, full-width tonal chapters and authentic technical visuals rather than a repeated name or generic decorative UI. Remove wheel interception entirely; actual physical scroll feel remains an owner/browser review item. Add documented F1 Race Intelligence v2 as flagship, clearly separated from the earlier Tableau project, using a simplified architecture illustration until owner-approved screenshots arrive. No live demo or unsupported metrics. No new recurring costs or dependencies. Existing public pages unchanged until approved deployment.
