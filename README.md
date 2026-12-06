# ForgeShop

A small e-commerce app built as a hands-on portfolio project: one deliberately
stable, frozen-scope application used to practice and demonstrate the full
delivery lifecycle, from writing features to building, testing, securing,
deploying, and monitoring them.

**Status:** Phase 0 (repo setup). Nothing below is claimed until it runs and
has proof in the Evidence table.

## Why this exists

ForgeShop shows both sides of software delivery in one repo:

- **Developer side:** full-stack features (Next.js frontend, FastAPI backend, PostgreSQL)
- **DevOps side:** Docker, CI/CD with GitHub Actions, Terraform, AWS, monitoring
- **QA automation:** unit, API, and E2E tests that run in CI
- **Security:** scanning in the pipeline (secrets, SAST, dependencies, images, ZAP),
  with findings tracked and fixed (planned; proof goes in the Evidence table)
- **AI automation:** added last, on top of a working base, with a human always
  making the final decision

The app scope is intentionally small and frozen so the focus stays on the
pipelines and engineering practices, not on feature creep.

## Stack

| Layer      | Choice                                 | Status  |
| ---------- | -------------------------------------- | ------- |
| Frontend   | Next.js + TypeScript                   | Planned |
| Backend    | FastAPI (Python)                       | Planned |
| Database   | PostgreSQL + Alembic migrations        | Planned |
| Delivery   | Docker, GitHub Actions, Terraform, AWS | Planned |
| Quality    | pytest, Playwright, k6                 | Planned |
| Monitoring | Prometheus + Grafana                   | Planned |

## Structure

Folders are added as each phase starts.

- `frontend/` - Next.js app (with its own Dockerfile)
- `backend/` - FastAPI app, migrations (with its own Dockerfile)
- `qa-automation/` - E2E, API, and load tests
- `devops/` - Terraform and monitoring config
- `.github/workflows/` - CI/CD pipelines
- `ai-automation/` - AI workflows (last phase)
- `docs/` - ADRs, threat model, runbook, database, API notes

## Evidence

| Claim                                      | Proof (link)                                       | Status   |
| ------------------------------------------ | -------------------------------------------------- | -------- |
| Monorepo layout and PR workflow documented | `docs/adr/0001-monorepo-layout-and-pr-workflow.md` | Verified |
| Codebase issues and backlogs               | `docs/issues.md`                                   | Verified |

## Roadmap

Phases: 0 Setup, 1 Core app, 2 QA + CI, 3 Security, 4 Cloud + CD,
5 Operations, 6 AI, 7 Polish. Tracked in GitHub Issues.
Architecture decisions: `/docs/adr`

## Quick start

(added only after the compose file actually works)
