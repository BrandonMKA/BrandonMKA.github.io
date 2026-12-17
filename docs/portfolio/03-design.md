# 03 — Design and interaction specification
**Version:** 1.0 | **Status:** visual direction agreed; detailed treatments proposed

## Design principles
Professional first, expressive second. Cinematic editorial composition inspired by Dennis Snellenberg (https://dennissnellenberg.com/), with original assets, text and implementation. Use motion to establish hierarchy and continuity, not to decorate unrelated work. Build a timeless personal brand for a broad technology professional with future data engineering aspirations.

## Tokens (proposed)
| Token | Value / guidance |
|---|---|
| ink | #171717 |
| stone | #999D9E (hero backdrop; verify text contrast) |
| paper | #F5F5F3 |
| white | #FFFFFF |
| accent | #455CE9 (verify contrast by state) |
| typography | Modern sans-serif; shortlist Geist/Inter Tight, self-host licensed fonts |
| scale | Responsive fluid editorial headings; readable 16px+ body target |
| spacing | 4/8px base; generous section spacing; fluid gutters |
| controls | Circular and pill calls to action; visible focus; 44px touch target aim |
| imagery | Original owner-approved portraits; project-specific screenshots and diagrams |

## Page specifications
**Home:** choreographed first-visit Hello reveal (nonblocking, skip/reduced-motion), full viewport portrait with prominent static name, minimal navigation, location (if approved) and accurate professional descriptor. Light introduction with magnetic About button. Selected work uses large rows with cursor-following actual preview on desktop; touch uses visible thumbnails. Experience highlights verified roles and results; skills grouped by capability; dark contact footer with optional small portrait and links.

**About:** editorial headline, approved additional portrait(s), professional journey, education, values, interests and future goals. No invented personal details. **Experience:** clear chronology, verified dates, impact and technologies, résumé access. **Work:** list/grid switch, category filters, project previews and clear direct links; default list on desktop and readable card layout on mobile. **Case study:** name, summary, actual screenshots, motivation, role, stack, architecture when relevant, challenges, results and limitations, GitHub/demo links, next project. **Contact:** clear email or approved contact channel, LinkedIn/GitHub/résumé; no contact form required initially.

## Motion choreography
| Effect | Behavior | Accessible alternative |
|---|---|---|
| Opening reveal | Once per homepage session, ~3.8s choreographed greeting/name/curtain/hero handoff; skip immediately, no loading dependency | Immediate content |
| Hero identity | Static name after initial entrance; no repeated scrolling banner | Static visible full name |
| Portrait parallax | Modest transform, no layout shift | Static portrait |
| Page transition | Continuous opaque curtain, ~420ms cover + 640ms reveal; route swap under cover | Instant or short fade |
| Magnetic controls | Pointer-only transform; hit area unchanged | Normal button |
| Project preview | Hover/focus preview bounded by viewport | Inline touch thumbnail and text |
| Menu | Animated panel and staggered links | Keyboard dialog, escape, focus restoration |
| Reveals and footer | Once per section, no opacity trap | Content visible immediately |
| Stats | Optional count-up for verified figures | Static accessible value |

Avoid scroll hijacking, custom cursors that hide the native pointer, constant motion without pause, excessive GPU effects and motion-dependent content. Keep résumé and contact discoverable. Test motion on low-power mobile; simplify where needed.

## Approval assets
Before hero implementation: owner provides high-resolution portrait and approves cropping, color treatment, alt text and public use. Before case studies: verify existing assets and permission to publish. Stock portraits and mockups are only prototype placeholders, never final personal imagery. Owner approves visual prototype and representative mobile layout at Gate G1.

## WP-2.3 visual revision (provisional)
Dark charcoal hero with asymmetrical stacked name and prominent real portrait, concise descriptor and work CTA, compact rounded desktop navigation and full menu on every viewport. Paper/ink content sections, larger project image treatments and restrained blue accent. System/Helvetica typography provisional until a licensed self-hosted font is selected. Do not imply transparent portrait integration until an appropriate asset is supplied. G2a requires owner review of actual desktop/mobile render.

## Welcome revision
Owner rejected initial 850ms overlay as abrupt. Revised sequence: masked greeting, name and subtitle, curved curtain and staggered hero entrance on a shared timeline. Skip button, Escape, keyboard focus and reduced-motion alternatives. Deep links bypass intro. Verify perceived continuity in browser before approval.

## Name banner removal — 2026-12-14
Owner found the oversized scrolling name redundant after the welcome and hero. Remove the marquee and its pause control entirely; the hero leads directly into the introduction. Retain existing welcome sequence and restrained portrait parallax with reduced-motion alternative. No replacement ticker.

## Route transition revision
Retain the outgoing page until covered, switch destination and scroll position behind the curtain, reveal upward. Do not replay welcome or show full name between pages. Reduced motion bypasses animation. Verify history and interrupted navigation.

## Reference-led transition revision (D-20)
Use a flexible curved SVG curtain, destination name and coordinated content movement with one frame clock. Approximate 1.44s total; no repeated monogram or welcome. Inspired by reference, not copied implementation. Actual motion acceptance pending.

## D-21 compact rhythm and scrolling
Reduce excessive blank areas: section padding 44–88px, intro 52–104px; shorter inner-page headings and footer spacing. Preserve purposeful whitespace and readable widths. Gentle wheel interpolation on coarse desktop mouse input only; touch/keyboard/reduced motion and nested scrolling remain native. No scroll hijacking via transformed document or virtual scroll container. Verify real input devices.

## Guided homepage chapters (D-22)
Owner prefers cinematic chapter navigation. Default guided mode on eligible desktop pointer devices; scroll gesture moves to next/previous chapter where near boundaries; preserve ordinary reading scroll in long chapters and mobile/keyboard/reduced-motion behavior. Active chapter rail provides direct jumps and free-scroll toggle. Do not add full-height whitespace to shorter chapters.

## D-23 continuous flow
Supersede guided wheel snapping with native continuous scroll and passive viewport-linked heading movement. Restore moderate whitespace, section padding 56–112px; no rail or forced scrolling. Keep reduced-motion static alternative. Contact information architecture remains open for owner review.

## WP-4.2 revised content architecture
Home: portrait, personal statement, actual project image showcases, professional impact, exploration, interests, shared contact footer. Work retains case studies. About includes career history and skills. Lab links exploration themes to existing projects. Contact and Experience legacy URLs redirect to relevant sections.

## D-25 — Editorial technology identity
Owner approved the reference-led direction: charcoal and warm off-white chapters, muted blue accents, statement-led hero with existing portrait, F1 Race Intelligence flagship architecture visual, screenshot-led secondary projects, process, professional impact and personal summary. Native scrolling with passive scroll-linked movement replaces wheel interpolation. Compact desktop links include résumé and footer contact. Original, not a replica of reference sites. Keep the case study gallery conditional until verified assets are supplied.
