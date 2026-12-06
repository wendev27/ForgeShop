# ADR 0001: Monorepo Layout and Pull Request Workflow

## Context and Decision

<!-- Group: context — why this decision is needed at Phase 0 -->

ForgeShop spans multiple layers (Next.js frontend, FastAPI backend, PostgreSQL, Docker, GitHub Actions, Terraform, AWS, QA, and later AI tooling)[cite: 1, 2].
Keeping everything in one repository with clear top-level directories lets one pull request update related code and docs together and makes review history easier to trace[cite: 2].

<!-- Group: decision — what we chose and the workflow rule -->

We will organize work under existing/planned top-level folders (`frontend/`, `backend/`, `devops/`, `qa-automation/`, `ai-automation/`, and `docs/`) and route changes through pull requests rather than direct commits to `main`.
Requiring pull requests creates a review checkpoint and prevents unverified changes from landing directly on the main branch[cite: 2, 8].

## Alternatives Considered

<!-- Group: alternatives — why other options were not chosen first -->

- **Polyrepo (separate repos per service):** Rejected early because coordinating cross-layer changes and linking evidence across separate repos adds overhead for a solo builder in Phase 0.
- **Direct commits to `main`:** Rejected because bypassing PR review makes it easy to merge untested or unverified changes[cite: 2, 8].

## Consequences and Trade-Offs

<!-- Group: consequences — operational and interview trade-offs -->

- **Trade-off:** A monorepo can accumulate noisy history or large diffs if PRs are too broad, so PRs must stay small and focused.
- **Security/quality benefit:** PRs give a single place to enforce branch protection, code review, and automated checks in later phases[cite: 2, 8].
