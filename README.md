# ForgeShop

A small e-commerce app built as a hands-on portfolio project: one deliberately
stable, frozen-scope application used to practice and demonstrate the full
delivery lifecycle, from writing features to building, testing, securing,
deploying, and monitoring them.

## Why this exists

I built ForgeShop to show both sides of software delivery in one repo:

- **Developer side:** full-stack features (Next.js frontend, backend API, database)
- **DevOps side:** Docker, CI/CD with GitHub Actions, infrastructure as code, monitoring
- **QA automation:** E2E and API tests that run in CI
- **Security:** vulnerability scanning and fixes (e.g. OWASP ZAP findings tracked and remediated)
- **AI automation:** added last, on top of a working base

The app scope is intentionally small and frozen so the focus stays on the
pipelines and engineering practices, not on feature creep.

## Structure

- `frontend/` - Next.js app
- `backend/` - API and business logic
- `ai-automation/` - AI/automation workflows
- `devops/` - Docker, Terraform, CI/CD, monitoring
- `qa-automation/` - E2E and API tests

## Evidence

| Claim                    | Proof                               |
| ------------------------ | ----------------------------------- |
| (fill in only when real) | link to workflow run, PR, or report |

## Decisions and roadmap

- Architecture decisions: `/docs/adr`
- Roadmap: GitHub Issues

## Quick start

(only after the compose file actually works)
