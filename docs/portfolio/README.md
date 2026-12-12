# Portfolio redesign | Project control center
**Baseline:** v1.0 • 2026-12-12 • Proposed for owner review

**Owner:** Brandon Aulac | **Repository:** BrandonMKA/BrandonMKA.github.io

This directory is the durable source of truth for the portfolio redesign. It records agreed direction, proposed implementation details and verification evidence. It is intended to live in the repository under `docs/portfolio/`. No implementation or deployment is claimed by this baseline.

## Document register
| Document | Purpose |
|---|---|
| [01 Charter](01-charter.md) | Goals, scope, stakeholders and governance |
| [02 Requirements](02-requirements.md) | Numbered requirements and acceptance criteria |
| [03 Design specification](03-design.md) | Visual identity, page layouts and motion |
| [04 Architecture](04-architecture.md) | Technical design, hosting, cost and chatbot |
| [05 Roadmap](05-roadmap.md) | Phases, work packages, dependencies and gates |
| [06 Verification and release](06-verification.md) | Test plan, traceability and deployment |
| [07 Risks and decisions](07-risks-decisions.md) | Risk register, decisions and open questions |
| [08 Project tracker](08-tracker.md) | Current status, backlog and handoff template |
| [09 Content inventory](09-content.md) | Content, assets and evidence requirements |

## Working rules
1. At the start of every implementation session, read this index, requirements, roadmap, decisions and tracker; inspect the current repository and latest test results.
2. Implement the next eligible **complete work package**, not arbitrary micro-steps. Keep changes scoped; do not silently expand scope.
3. Work on a branch; review diff, run relevant checks, document evidence and update the tracker in the same change. Do not mark work complete without evidence.
4. Update requirement IDs, decision log and tests when scope changes. Never overwrite historical decisions; supersede them with a new entry.
5. Record actual commit SHA, verification commands, failures, remaining tasks and next package. Do not store secrets, confidential employer data or personal contact details beyond approved public content.
6. User approval is required for domain purchase, public release, paid services, public personal assets and material scope changes.

## Current baseline
Planning package drafted. No repository audit, code changes, domain availability check, purchases or test execution performed. Next eligible work: WP-0.1 baseline audit. All dates are planning estimates relative to kickoff, not commitments.
