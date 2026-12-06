# ForgeShop Issues / Backlog

<!-- Group: phase-0 — close out repository guardrails before building features -->
## Phase 0: Repo Setup

- [ ] **Configure branch protection on `main`**
  - Done when: Direct pushes to `main` are blocked and changes require a pull request.
- [ ] **Update `README.md` Evidence table accurately**
  - Done when: Every row has a real file or run link and only verified items say `Verified`.

<!-- Group: phase-1 — core app scope (DB, FastAPI, Next.js wiring, Compose) -->
## Phase 1: Core App

- [ ] **Design PostgreSQL schema and initial Alembic migration**
  - Done when: `users`, `products`, `carts`, `orders`, and `order_items` tables create cleanly on a fresh database.
- [ ] **Implement stock-safe order placement transaction**
  - Done when: Concurrent orders for the last item cannot oversell, proven by a test.
- [ ] **Build FastAPI CRUD and JWT auth with ownership checks**
  - Done when: Auth, role checks, and object-level order ownership pass API tests.
- [ ] **Connect Next.js frontend to FastAPI (replace mock data)**
  - Done when: Catalog, cart, checkout, auth, and orders read/write real API responses instead of mock data.
- [ ] **Run full stack locally with Docker Compose**
  - Done when: A single `docker compose up` command starts the app and passes a health/smoke check.
