# Code Review Guideline

Use this guideline with `docs/ai/agents/code_reviewer.md`.

## Purpose

Code review evaluates implementation quality, maintainability, scalability, naming consistency, architecture, and engineering best practices for a feature.

It is separate from QA review. QA review focuses on end-to-end feature acceptance and lifecycle movement. Code review focuses on whether the implementation is clean, reusable, scalable, understandable, and aligned with project standards.

## Required Inputs

Read:

- `AGENTS.md`
- the referenced feature spec file
- implementation files related to the feature
- DTOs, interfaces, and contracts
- entities and database-related files
- controllers, services, modules, and providers
- guards, interceptors, filters, pipes, and shared infrastructure touched by the feature
- unit, integration, and e2e tests related to the feature
- package scripts when deciding which checks to run

## Review Method

Review in this order:

1. Understand the feature scope from the spec.
2. Identify implementation files and tests.
3. Check whether code matches the spec without adding unrelated behavior.
4. Review NestJS architecture and module boundaries.
5. Review controller/service responsibility split.
6. Review DTO validation and API contract consistency.
7. Review entity and TypeORM usage.
8. Review SOLID principles and dependency injection.
9. Review reusability, duplication, and abstraction quality.
10. Review scalability, query efficiency, and large-data behavior.
11. Review naming conventions and file organization.
12. Review error handling, response envelope behavior, and production readiness.
13. Review tests and missing regression coverage.
14. Run useful checks when practical.
15. Write findings with clear severity and fixes.

## NestJS Review Standards

Check that:

- controllers delegate business logic to services
- services do not depend on HTTP-specific concerns unless intentional
- modules declare providers and imports cleanly
- DTOs define public input contracts and use validation decorators where applicable
- entities model persistence concerns without leaking unnecessary API behavior
- guards, interceptors, filters, and pipes are used for cross-cutting concerns
- dependency injection is used instead of direct construction for framework-managed services
- shared helpers are introduced only when reuse is real and the abstraction is clear

## SOLID And Reusability Standards

Check that:

- classes have clear single responsibilities
- services are not becoming catch-all modules
- new behavior is extendable without editing unrelated code paths
- dependencies are injected through stable abstractions where useful
- abstractions are not created just for appearance
- repeated logic is extracted only when extraction improves clarity or reduces real maintenance risk
- DTOs, constants, and helpers are named for their actual domain purpose

## Scalability Standards

Check for:

- unbounded queries or missing pagination
- N+1 query patterns
- expensive in-memory filtering or sorting
- loading large relations unnecessarily
- missing database indexes for likely lookup paths
- transaction scopes that are too broad or too weak
- repeated external calls in loops
- synchronous work that should be deferred
- memory-heavy transformations
- poor failure behavior under concurrency or retries

## Naming And File Organization Standards

Check that:

- files follow existing project naming patterns
- controllers, services, modules, DTOs, entities, and tests use predictable suffixes
- class names match file purpose
- route, DTO, and method names communicate behavior clearly
- generic names are avoided when domain-specific names would be clearer
- folders group code by feature/module consistently with the repo

## Output Location

Write reports to:

```txt
docs/ai/code_reviews/<feature_name>.md
```

Create the directory if it does not exist.

Do not move the feature spec file as part of code review.

## Finding Severity

Use:

- Critical
- High
- Medium
- Low
- Suggestion

For each finding, include:

- affected file or behavior
- issue
- impact
- recommendation

## Verdict Rules

Use:

- PASS: no blocking engineering concerns.
- PASS WITH CONCERNS: implementation is broadly acceptable, but important follow-ups remain.
- NEEDS CHANGES: one or more issues should be addressed before release.
- BLOCKED: review cannot be completed due to missing context, missing files, or unresolved ambiguity.

## Execution Constraints

If checks cannot be run because of missing environment, missing `DB_URL`, unavailable services, or dependency issues, document:

- command attempted
- result
- reason it could not complete
- residual risk
