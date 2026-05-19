# Security Review Guideline

Use this guideline with `docs/ai/agents/security_agent.md`.

## Purpose

Security review identifies vulnerabilities and production security risks before release.

The review should focus on realistic exploitability, data protection, authorization correctness, and maintainable fixes.

## Required Inputs

Read:

- `AGENTS.md`
- referenced spec, if one exists
- controllers
- services
- DTOs and validation logic
- guards and auth modules
- entities and database access code
- config and environment handling
- exception filters and response interceptors
- dependency changes
- tests

## Review Areas

Check:

- authentication
- authorization
- tenant/user isolation
- input validation
- output filtering
- sensitive data exposure
- injection risks
- rate limiting and abuse cases
- error leakage
- secrets handling
- dependency risk
- logging privacy
- external integration boundaries
- rollback and incident response

## Severity

- Critical: easy or likely exploit causing account takeover, data breach, privilege escalation, or widespread compromise.
- High: serious security weakness with plausible exploit path.
- Medium: meaningful risk requiring mitigation but limited exploitability.
- Low: minor hardening issue.
- Suggestion: best-practice improvement.

## Fix Guidance

Recommended fixes should:

- preserve existing contracts where possible
- be narrowly scoped
- reduce exploitability
- be testable
- include regression tests where practical
- avoid large rewrites unless necessary
