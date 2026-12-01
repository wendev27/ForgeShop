s

# DevOps

Infrastructure, containerization, and CI/CD for ForgeShop.

## Structure

```
devops/
├── docker/        # Dockerfiles per service
├── terraform/     # Infrastructure as code
├── monitoring/    # Prometheus/Grafana configs (if used)
└── scripts/       # Deploy and helper scripts
```

CI workflows live in `.github/workflows/` (GitHub requires this location) and call into this folder.

## Prerequisites

- Docker and Docker Compose
- Terraform >= x.x (if used)

## Run the full stack locally

```bash
docker compose -f devops/docker-compose.yml up --build
```

Frontend: http://localhost:3000, Backend: http://localhost:PORT

## Environment variables

Copy `.env.example` to `.env` in each service. Never commit `.env`.

## CI/CD

| Workflow     | Trigger       | What it does         |
| ------------ | ------------- | -------------------- |
| `ci.yml`     | PR            | Lint, test, build    |
| `deploy.yml` | Merge to main | Build images, deploy |

## Deployment

Short description of where it runs and how to deploy or roll back.
