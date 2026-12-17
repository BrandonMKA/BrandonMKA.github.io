# 09 — Content and asset inventory
**Version:** 1.0 | **Status:** candidate inventory; verify against repository and owner

## Personal and professional content
| Item | Proposed source / treatment | Status |
|---|---|---|
| Name and professional descriptor | Existing portfolio; broad technology professional | Verify |
| Primary portrait | Owner-provided high-resolution photo, approved crop and alt text | Needed |
| About photos and interests | Owner-provided; optional | Needed / optional |
| Current and past roles | Existing résumé and owner confirmation | Verify |
| Education | Existing résumé; exact degree and dates | Verify |
| Automation runtime improvement | Owner-reported >40%; confirm wording, permission and evidence | Verify |
| Skills | Actual experience only; group by data, cloud, software and automation | Verify |
| Résumé | Owner-approved public PDF, local hosting, check private details | Verify |
| Contact links | Approved public email, LinkedIn, GitHub | Verify |

## Candidate project inventory
| Project | Suggested visual | Evidence needed |
|---|---|---|
| Formula 1 Analytics | Actual dashboard/chart images | Repo, role, data source, results |
| AI Procurement Automation | Actual workflow/product screenshots | Repo, role, implementation and limitations |
| Digital Scrapbook | Actual interface and relevant architecture/security diagrams | Public-safe summary and verified feature status |
| Sleep Journal | Actual app screenshots | Repo, role, stack and status |

These names reflect prior discussion, not an audited list or proof of completion. Add/remove projects after audit. Avoid exposing private scrapbook data, employer data, proprietary code or credentials. Only publish screenshots with sanitized data and permissions.

## Content record schema (proposed)
Project slug, title, summary, category, status, dates, role, stack, motivation, implementation, challenges, outcomes (with evidence and limitations), assets (path, alt, caption, rights), public links, featured flag, display order, last verified date. Professional experience: organization, role, date range, responsibilities, approved achievements, source/verification date. Private verification notes stay outside published assets and public repository if sensitive.

## Asset acceptance
Local optimized AVIF/WebP where supported with suitable fallback; responsive sizes and explicit dimensions; alt text; copyright/license checked; no stock substitute for personal portrait; no screenshot presented as real if illustrative. Keep originals private if metadata or sensitive content exists. Review EXIF and redact data before publication. Ensure fonts licensed for self-hosting.

## Core pages draft content
`src/data/profile.js` contains candidate current-role information and existing public interests/education. Owner must verify title, dates, duties, degree wording and portrait rights. The existing PDF is not updated and may omit the current role; replace with owner-approved PDF before release. No Digital Scrapbook entry is published yet.

## WP-3.1 inventory update
Three existing case studies migrated: ai-procurement, sleep-journal, f1-analysis. Existing local images preserved; sleep journal cover now uses the interface screenshot rather than logo in the catalog/case study. Presentation captions and conceptual flows live in src/data/projectPresentation.js. Verify accuracy, image contents and rights before release. Digital Scrapbook remains unpublished.

## WP-4.2 content backlog
Owner will supply photographs later. No empty placeholders. Digital Scrapbook case study requires verified public scope, ownership, screenshots, architecture, tests and limitations. Demo videos require recordings; interactive F1 requires licensed/verified data. Lab is exploration topics only. Verify résumé, employment dates and automation metric before production.

## D-25 flagship content update
F1 Race Intelligence v2 case study derived from its main README and dated December 14, 2026 local audit values as quoted there. Architecture visual is conceptual and explicitly framed as local-first/release qualification. No screenshots, videos or live link supplied; add only after verification and permission. Earlier Formula 1 Pit Stop Analysis remains in Work. Owner must verify public professional claims and image rights; approved additional photography still deferred.
