# 08 — Project tracker and session handoff
**Version:** 1.0 | **As of:** 2026-12-14

## Current state
Remote source audit complete; baseline runtime verification pending. 0 of 14 packages verified complete. Owner authorized starting foundation work and waived screenshots. Development branch redesign/v2; main and archive/v1 at 9ac1000.

| Package | Status | Evidence / next action |
|---|---|---|
| WP-0.1 | Review | Remote source audit and branches verified; local baseline build/lint/audit/routes pending; screenshots waived |
| WP-1.1 | In progress | Initial tokens, shell, mobile navigation and focus foundation implemented ahead of G0 at owner request; runtime verification and G1 approval pending |
| WP-2.1 | In progress | Portrait-led homepage prototype implemented at owner direction; existing portrait provisional, visual and runtime checks pending |
| WP-2.2 | In progress | Core routes, editorial pages and navigation implemented; owner review and runtime verification pending |
| WP-2.3 | Review | Refined hero, navigation and page styling committed; owner visual acceptance and runtime checks pending |
| WP-3.1 | Review | Catalog and three case studies implemented; content approval, G2/G2a and runtime checks outstanding |
| WP-4.1 | Review | Motion implementation committed; runtime, reduced-motion, touch and visual checks pending |
| WP-4.2 | Review | Content/navigation refinement committed; assets, claims and browser verification pending |
| WP-5.1 | Not started | Await G4/G4b |
| WP-5.2 | Not started | Await QA |
| WP-6.1 | Not started | Await G5 and owner approval |
| WP-7.1 | Deferred | Await foundation release |
| WP-7.2 | Deferred | Await local assistant and verified free plans |
| WP-8.1 | Deferred | Await assistant decision |

## Backlog and status conventions
Ready = dependencies satisfied; In progress = branch and scope recorded; Blocked = named blocker and next action; Review = implementation awaiting checks/approval; Done = gate evidence recorded; Deferred = intentionally later. No percentage complete based on unverified code. Bugs are tracked with issue IDs in register; material changes require a decision ID.

## Session handoff template (append per session)
- Date / session:
- Starting branch and commit:
- Work package / requirement IDs:
- Changes made (paths and summary):
- Commands and results (actual):
- Evidence / screenshots / CI links:
- Issues, limitations, decisions:
- Ending commit / deployment (if any):
- Status and next eligible package:
- Owner input required:

## Release log
No releases yet under this redesign. Record version, date, commit, deployment URL, change summary, checks, approver and rollback reference for each release.

## Continuation prompt
Continue the Brandon Aulac portfolio redesign using the repository's `docs/portfolio/README.md` and linked requirements, roadmap, architecture, design, risk/decision register, verification plan and tracker. Inspect the latest repository state and test evidence before changing anything. Implement the next eligible complete work package; preserve existing content and agreed design direction, keep the live site safe, and update the tracker and decisions with actual evidence. Domain is the only allowed recurring cost; assistant is deferred until foundation release. Never invent progress, claims, tests or repository state. If docs are unavailable, request the documentation package rather than guessing.

## Session — 2026-12-12
- Starting commit: 616f5e37ffa800d0b28638c35c514f1c112396ef (redesign/v2).
- Source audit: React 19/Vite 7, React Router, existing three case studies, portrait and résumé, main-only automatic Pages deployment, basic IntersectionObserver reveals. README route/asset descriptions stale; current role absent; content review required. No existing automated test script.
- Changes: semantic palette and typography/spacing/motion tokens, editorial navigation/footer, native mobile dialog, skip link, focus treatment, lint command, duplicate slash asset path correction. Existing routes and content preserved. No new dependencies or services.
- Verification: remote source and tree read only; build, lint, browser, dependency audit and accessibility tests not executed in this session. No claim of pass. Original baseline can be tested on archive/v1 in separate worktree. Screenshot evidence waived by owner (D-11).
- Next: run baseline and new branch checks; review mobile/desktop foundation; address existing lint findings; obtain visual approval before full hero. No deployment or merge.

## Verification follow-up — 2026-12-12
- Owner ran lint locally: ESLint 9.39.5 aborted loading config at reactHooks.configs.flat.recommended (TypeError). Lockfile pins react-hooks 5.2.0.
- Fix commit 52d9c1e: register hooks plugin and rules explicitly; capitalized/underscore variable exemption for JSX (does not detect all unused capitalized identifiers). No dependency changes.
- Status: fix committed, rerun pending. Build result not supplied. WP-0.1 and WP-1.1 remain unverified; no release.

## Lint follow-up — 2026-12-12
- Owner rerun: config now loads; two errors (Reveal JSX component parameter unused; ThemeContext mixed exports), zero warnings.
- Remediation: apply existing JSX naming convention to arguments as well as variables; extract shared context and hook into theme.js; provider module exports only component, update consumer. No dependencies changed. Capitalized argument exemption is a temporary limitation of current JSX lint setup.
- Verification pending: npm run lint and npm run build on updated branch. No gate closed.

## Homepage implementation — 2026-12-12
- Starting commit: 69d321427ac0b3c46ac89fe4908b9e689d0c4c03. Owner requested next work; no explicit clean lint/build result or G1 approval supplied. Proceed with reversible prototype, do not close gates.
- Replaced homepage with portrait-led editorial hero, large static name, selected-work rows with real local images, experience and skills sections, journey disclosure and personal interests. Reused global contact footer; corrected ProjectCard description field.
- Existing headshot is provisional; no image modification or new assets. Existing public experience records preserved pending current-role/title and résumé review. Intro CTA temporarily routes to Contact until About exists. Static name and thumbnail hover are preliminary; marquee, parallax and pointer previews deferred to WP-4.1.
- Verification: source review only; local lint, build, route, desktop/mobile and reduced-motion checks outstanding. No new dependencies, no deployment, no gate closure.
- Next: verify prototype and portrait, then WP-2.2 core pages and navigation.

## Core pages implementation — 2026-12-12
- Starting commit: 082468fe8e8805261ddf67640ae6719ba8f47009. Owner requested next work; previous lint/build/visual gates still not confirmed.
- Added About, Experience and Resume routes, redesigned Contact, extended responsive navigation, connected homepage CTAs, updated journey language and README. Centralized draft current professional profile in src/data/profile.js; existing historical records and local PDF retained.
- Current role/date and responsibilities are draft content based on previously supplied career information, not independently verified. Owner must approve exact role, dates, public wording and refreshed résumé before release. Existing portrait reused provisionally; no extra photos added.
- Verification: source review only; lint, build, routes, PDF preview/fallback, desktop/mobile and keyboard behavior pending. No new dependencies or paid services. No release or gate closure.
- Next: verify core routes and proceed to WP-3.1 portfolio catalog/case studies at owner direction.

## Visual refinement — 2026-12-12
- Starting commit: c5a3524f2ceac9f54a584255046c6e6301a0e197. Owner reported dissatisfaction with current look and requested next visual refinement package. Added WP-2.3 and G2a to roadmap.
- Replaced three-column hero with a dark, asymmetric editorial composition, stacked name, prominent existing portrait, single work CTA and current-role strip. Simplified desktop navigation and added persistent menu trigger with full route access; redesigned dialog in dark theme. Refined selected work imagery, typography, spacing, impact panel and inner-page styling. No external font downloads, image fabrication, new dependencies or paid services.
- Design decision: use system/Helvetica stack provisionally and an intentional rectangular photo composition rather than pretending existing headshot is a transparent cutout. New high-resolution portrait and self-hosted licensed font remain approval items. Full motion effects remain WP-4.1.
- Verification: source review only; actual browser layout, local lint/build, accessibility, reduced motion and owner visual approval not verified. G2a remains open. No production change.
- Next: owner reviews refined design before further expansion; WP-3.1 follows acceptance.

## Project portfolio overhaul — 2026-12-12
- Starting commit: 5a40aaea6f8ef4b4fc8c66cf6b51c75b49e8bf1c. Owner requested next package; no explicit G2a approval or clean build/lint evidence supplied. Proceed with reversible development only, no gate closure.
- Replaced project catalog with responsive list/grid and category controls, counts, accessible pressed states and empty state. Added reusable WorkPreview, presentation metadata, screenshot-led case study template, conceptual workflow illustrations, section navigation, linked galleries and next-project navigation. Existing slugs, project facts and links retained.
- Three existing projects only; Digital Scrapbook deferred pending approved public content. Workflow diagrams explicitly conceptual; no new measured outcomes claimed. Existing screenshots require permission/privacy review and captions require owner verification. No dependencies or paid services added.
- Verification: source review only; local lint/build, direct links, filters, list/grid, gallery assets, responsive and accessibility checks pending. No production changes.
- Next: WP-4.1 motion development, with accumulated review gates still open.

## Advanced motion — 2026-12-12
- Starting commit: 073aa039622a7fce541741c3c04e5b4f68f498d4. Owner requested next package; no explicit G2a/G3 acceptance or clean lint/build evidence. Continue reversible development only.
- Added nonblocking session welcome overlay, curved route arrival sweep, animated hero typography, pauseable name marquee, bounded scroll portrait parallax, magnetic links with fixed hit targets, pointer-following local project previews, staggered native-dialog menu and catalog entry effects. Existing section reveals now keep content visible even before observer activation. No animation libraries or new paid services.
- Implementation decisions: CSS and native browser APIs; route arrival rather than delaying navigation for exit animation; inline thumbnails remain on touch/keyboard; reduced motion disables continuous and decorative motion. Welcome overlay is pointer-transparent and short, not a loading gate. Existing headshot remains provisional.
- Verification: source review only; lint/build, session welcome, reduced motion, pause/resume, navigation/focus, pointer preview bounds, touch/scroll cleanup and performance remain pending. No gate closure or production deployment.
- Next: WP-5.1 QA, accessibility, SEO, automated checks and accumulated verification.

## Welcome choreography revision — 2026-12-12
- Starting commit: e1572d2b0035ba38ac176ea70baf780f8b0826f0. Owner reported original 850ms welcome was boring, short and felt like a cut. Replaced with 3.8s coordinated sequence: greeting, name, subtitle, progress, curved curtain and staggered hero/header handoff. Suppressed initial competing route overlay and removed original hero entry timing. Skip button, Escape, focus-triggered skip, reduced-motion and timeout fallback; only first homepage entry per session, deep links bypass. No dependencies added.
- Visual acceptance and actual browser timing still pending. Other route transitions unchanged. WP-4.1 remains Review. No production change.

## Homepage motion refinement — 2026-12-14
- Owner disliked the oversized repeated scrolling name after welcome and hero. Removed marquee markup, continuous keyframes, pause toggle and associated state. Retained portrait parallax and existing intro; no replacement ticker. Updated R-02/R-09, design, roadmap and test expectations (D-18 supersedes marquee portion of D-16).
- Verification: source review only; lint/build and browser continuity remain pending. WP-4.1 stays Review. No production change.

## Route transition refinement — 2026-12-14
- Owner reported choppy arrival-only transitions. Retain outgoing route until a single opaque curtain covers viewport; switch route and reset scroll under cover, then reveal destination. Native Web Animations API, 420ms cover + 640ms reveal, reduced-motion and unsupported-browser immediate fallback, timeout and interruption handling. No dependency changes. Welcome and marquee removal preserved.
- Source review only; browser timing, focus, history, rapid navigation, hash links and local lint/build pending. WP-4.1 remains Review. No production deployment.

## Reference-driven transition revision — 2026-12-14
- Owner requested smoother transitions specifically referencing https://dennissnellenberg.com/contact. Replaced flat monogram wipe with original SVG curved curtain and destination label. Single requestAnimationFrame clock coordinates curtain geometry, outgoing/incoming content offset and route swap at full coverage; no arrival-only overlay. Restores known history scroll positions, retains reduced-motion fallback and interruption cleanup. No new dependencies.
- Reference inspected as HTML/text, not live animation playback. Visual fidelity and smoothness require browser testing; no assertion of equivalent motion or verified performance. WP-4.1 remains Review. No production deployment.

## Scroll and density refinement — 2026-12-14
- Owner requested smoother scrolling and less whitespace. Added bounded wheel interpolation for coarse mouse-wheel gestures, leaving touch, keyboard, nested scroll areas, small precision gestures and reduced motion native. Route transitions cancel momentum. Trackpad detection is heuristic, not guaranteed. Reduced global section padding, inner-page headers, intro/footer spacing and project/case-study gaps; preserved content and typography hierarchy. No dependencies added.
- Actual scroll feel, gesture classification, browser compatibility, spacing and route interactions require local verification. No production release.

## Guided homepage scrolling — 2026-12-14
- Owner requested cinematic section-to-section scrolling instead of ordinary wheel smoothing. Added guided desktop chapters (hero, introduction, work, experience, capabilities, interests, contact), eased native scroll animation, gesture threshold and cooldown, active chapter rail and Free/Guided toggle. Long sections remain freely scrollable until edges; reverse navigation enters long previous sections near their end. Generic wheel interpolation is disabled in guided mode. Touch, keyboard, reduced motion and other routes retain native/free scroll. No forced viewport-height sections or additional dependencies.
- Local browser testing required for Mac trackpad momentum, long sections, reverse direction, footer, rail overlap, keyboard, reduced motion and route cancellation. No claim of runtime verification. WP-4.1 remains Review.

## Continuous scroll revision — 2026-12-14
- Owner reported guided chapter scrolling still choppy and requested some whitespace restored and more natural flow. Replaced forced wheel interception, chapter rail and toggle with passive scroll-linked section motion; native precision gestures remain native, coarse wheel interpolation retained. Section padding now 56–112px, introduction 68–135px; no forced full-screen chapters. Removed independent reveal animations on homepage sections to avoid competing transforms. No dependencies.
- Contact page retained pending owner decision; recommend differentiating dedicated contact content from shared footer or consolidating later. Content expansion recommendations are not implemented without verified public content. Browser and physical trackpad verification outstanding.

## WP-4.2 — Content and information architecture — 2026-12-14
Retried after failed write. Owner deferred photographs. Contact now same-page footer; legacy /contact redirects home footer. About contains career history and capabilities; legacy /experience redirects About experience. Home uses three screenshot-led showcases, concise impact and learning section. New Lab describes exploration topics and links real projects; no claims of completed new experiments. Existing photographs retained; no empty placeholders. Direct-anchor behavior adjusted. No runtime tests or gate acceptance yet. Next WP-5.1 QA; Digital Scrapbook, original videos, approved photos and data-backed demos await assets/verification.

## D-25 — Cinematic technology portfolio — 2026-12-16
Approved reference-led direction applied on redesign branch: statement-led hero, warm paper/charcoal palette, full-width editorial chapters, F1 Race Intelligence v2 first-class case study based on main README, four catalog cases, three featured projects, existing screenshots/headshot, architecture visual for new flagship, concise experience and contact. Native scroll replaces wheel interception; curtain shortened and final geometry fully exits. No new dependencies, no production deployment. Verification: npm ci succeeded, npm run lint and npm run build passed on fetched source; project data invariant checks passed. Chromium executable unavailable in local environment; browser visuals, interaction timing, mobile and physical trackpad checks remain pending. WP-4.1 and WP-4.2 remain Review; next WP-5.1 after owner review.
