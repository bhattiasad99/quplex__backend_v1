# QA Review Guideline

Use this guideline with `docs/ai/agents/qa_agent.md`.

## Purpose

QA review validates whether an implementation is correct, production-safe, maintainable, scalable, and compatible with existing behavior.

QA is not only syntax review. QA must understand the product workflow before judging implementation quality.

## Required Inputs

Read:

- `AGENTS.md`
- referenced feature spec, preferably from `docs/ai/specs/implemented/`
- implementation files
- tests
- DTOs and contracts
- entities and database-related files
- controllers and services
- guards, interceptors, filters, and shared infrastructure
- relevant README or architecture docs

## Clarification Gate

Stop and ask questions when critical context is missing.

Examples:

- no spec and intended behavior is unclear
- unclear authorization rules
- unclear frontend expectations
- unclear status codes or response body
- unclear database ownership or visibility rules
- unclear concurrency expectations

## Review Method

Review in this order:

1. Business context
2. Feature behavior
3. User personas and workflows
4. Test data
5. Test strategy
6. English test cases
7. Code quality and architecture
8. Backward compatibility
9. Edge cases
10. Scalability
11. Production risk
12. Findings and verdict

## Output Location

Do not create a separate QA report file.

Append the QA report to the bottom of the same spec file, then move that spec file to:

```txt
docs/ai/specs/qa_review_done/<feature_name>.md
```

The spec file should remain the single source of truth for the feature history.

## Finding Severity

Use these categories:

- Critical: likely production outage, data loss, security breach, or major contract break.
- High: serious correctness, auth, data integrity, or regression risk.
- Medium: important edge case, maintainability, scalability, or partial workflow risk.
- Low: minor issue with limited impact.
- Suggestion: improvement that is useful but not required for release.

## Verdict Rules

Use:

- PASS: no blocking or meaningful concerns.
- PASS WITH CONCERNS: implementation can proceed, but risks or follow-ups remain.
- FAIL: blocking correctness, security, data integrity, production, or contract issues exist.

## Execution Constraints

If local services, seeded databases, containers, or E2E execution are unavailable, still perform static review.

Document:

- what was executed
- what was not executed
- why it was not executed
- residual risk
