# 02 — Product requirements document (PRD)
**Version:** 1.1 | **Status:** proposed baseline

## User needs
As a recruiter, I can identify Brandon's role, experience and résumé quickly. As a technical interviewer, I can explore actual projects and understand his contributions, architecture and outcomes. As a professional contact, I can learn about his interests and reach him. As the owner, I can publish updates without redesigning the site or paying recurring service fees beyond the domain.

Priority: M = mandatory for foundation release; L = later assistant release; S = desirable, subject to performance. Acceptance criteria are testable targets, not completed results.

| ID | Priority | Requirement | Acceptance criterion |
|---|---|---|---|
| R-01 | M | Professional personal brand; Dennis Snellenberg as inspiration, not clone | Owner approves original design; broad technology identity; no false title |
| R-02 | M | Portrait-led hero with static name typography | Approved real portrait, readable name, no repeated scrolling name banner; static reduced-motion alternative |
| R-03 | M | Core navigation | Home, Work, About (including Experience), Lab, shared contact footer and résumé accessible within two interactions; keyboard and touch supported |
| R-04 | M | Homepage sections | Hero, introduction, selected work, experience, capabilities and contact present |
| R-05 | M | Work catalog | All approved projects listed; responsive list/grid and category filters with meaningful empty state |
| R-06 | M | Project case studies | Each includes overview, role, stack, implementation, challenges, outcomes/limitations, links where available |
| R-07 | M | About including Experience | Accurate career history, education and interests; date and metric claims verified by owner |
| R-08 | M | Contact and résumé | Approved public links, working PDF hosted on own domain; no required account |
| R-09 | M | Motion | Opening reveal, parallax, page transitions, magnetic controls, project previews, section reveals; no blocked reading or interaction |
| R-10 | M | Project-specific visuals | Data diagrams only on relevant work; real screenshots or clearly labeled illustrations |
| R-11 | M | Responsive design | No unintended horizontal scroll at 320–1440px; touch alternatives to hover; readable text |
| R-12 | M | Accessibility | Target WCAG 2.2 AA; keyboard focus, semantic headings, contrast, labels, alt text, skip link; reduced motion and pause/stop for persistent motion |
| R-13 | M | Performance | Proposed mobile Lighthouse performance ≥90 on representative pages; LCP ≤2.5s, CLS ≤0.1, INP ≤200ms as field targets when data exists |
| R-14 | M | Discoverability | Unique titles/descriptions, canonical URLs, sitemap, robots, social metadata, meaningful 404 and stable direct routes |
| R-15 | M | Independent hosting | Custom HTTPS domain served outside GitHub; essential assets self-hosted; no GitHub requests needed to view work or résumé |
| R-16 | M | Cost ceiling | Only domain registration/renewal may cost money; no paid tier, automatic upgrades or overage |
| R-17 | M | Security and privacy | No client secrets or confidential data; minimal tracking; safe external links and reasonable security headers |
| R-18 | M | Maintainability | Reusable components, centralized tokens and content schema; README, build and deployment instructions |
| R-19 | M | Release safety | Preview deployment, automated checks, owner approval, tested rollback and URL verification |
| R-20 | L | Optional assistant | Opens only by user action, dismissible, accessible and visually consistent |
| R-21 | L | Grounded answers | Uses approved public facts, cites/links relevant pages, declines unsupported questions; not impersonating owner |
| R-22 | L | Free AI and fallback | Server-side key, free-only plan, rate/size limits, hard quota, local retrieval fallback on errors/quota; core site unaffected |
| R-23 | L | Assistant privacy/security | No employer-private knowledge; no persistent chat logs by default; disclose third-party processing; injection/abuse tests |
| R-24 | S | Enhanced project demos | Relevant interactive visualizations, with accessible static fallback and no required external service |

## Non-goals and constraints
No global pipeline artwork, fake terminal, neon hacker theme, invented metrics, expensive animation stack or forced AI dependency. Preserve verified existing content and URLs where practical. Keep navigation and content useful without animation. Actual domain name, photograph, fonts, framework choices and hosting account configuration require verification/approval. Provider free tiers must be revalidated before deployment.

## Definition of done
Requirement implemented, reviewed against criteria, relevant tests pass, accessibility/performance checks recorded, docs and tracker updated, known limitations disclosed. Release acceptance requires all mandatory requirements or an explicit owner-approved exception; later assistant requirements do not block foundation release.
