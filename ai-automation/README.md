# AI Automation

AI-assisted CI triage for ForgeShop: summarizes failed pipeline runs and security scan reports into a short PR comment, so the cause of a failure is visible without digging through logs.

**Status:** Planned (nothing implemented yet)

## Planned scope

- Read logs/reports from a failed workflow run (tests, lint, OWASP ZAP report)
- Redact secrets and trim the input before sending it to an LLM
- Post a short summary as a PR comment: what failed, likely cause, suggested next step
- Read-only: it never pushes code or changes data

## How it fits in

Runs as a step in a GitHub Actions workflow (`.github/workflows/`), not as a long-running service. It does not touch the backend or the database.

```
failed CI run -> logs/reports -> ai-automation script -> PR comment
```

## Structure (planned)

```
ai-automation/
├── src/            # Log parsing, redaction, LLM call, comment poster
├── prompts/        # Versioned prompt templates
├── tests/          # Tests with mocked LLM responses
└── .env.example    # API key and config names (never commit .env)
```

## Safety and limits

- API key stored as a GitHub Actions secret, never in the repo
- Logs are untrusted input: secrets are redacted and output is treated as text only
- Workflow uses minimal permissions (read contents, write PR comments only)
- Summaries are advisory; a human decides what to fix

## Roadmap

Tracked in GitHub Issues:

- [ ] Parse and redact a sample log
- [ ] LLM summary with mocked tests
- [ ] Post PR comment from a workflow
- [ ] Add ZAP report as an input

## Known limitations

To be filled in once it runs: accuracy, cost per run, input size limits.
