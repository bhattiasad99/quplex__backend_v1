# <Feature Name> Spec

# Table Of Contents

1. [Goal](#goal)
2. [Scope](#scope)
3. [Non Goals](#non-goals)
4. [Existing System Context](#existing-system-context)
5. [Hard Rules](#hard-rules)
6. [Functional Requirements](#functional-requirements)
7. [Edge Cases](#edge-cases)
8. [Acceptance Criteria](#acceptance-criteria)
9. [English Test Cases](#english-test-cases)
10. [Contract Preservation Requirements](#contract-preservation-requirements)
11. [Technical Constraints](#technical-constraints)
12. [Implementation Notes](#implementation-notes)
13. [Risks](#risks)
14. [Rollback Strategy](#rollback-strategy)
15. [Sanity Checklist](#sanity-checklist)
16. [Spec Quality Self-Assessment Checklist](#spec-quality-self-assessment-checklist)
17. [Commands](#commands)
18. [Automated Test Plan](#automated-test-plan)
19. [Implementation Report](#implementation-report)
20. [QA Review Report](#qa-review-report)
21. [QA Changes Implemented](#qa-changes-implemented)
22. [Current System Summary](#current-system-summary)
23. [Final Verification Report](#final-verification-report)
24. [Change History](#change-history)

---

# Goal

Describe what is being built, why it exists, who uses it, and the business outcome.

---

# Scope

Define what is included.

---

# Non Goals

Define what must not be changed, redesigned, or included.

---

# Existing System Context

Describe current architecture, APIs, workflows, dependencies, event flows, database relationships, frontend dependencies, and infrastructure assumptions.

---

# Hard Rules

Define strict non-negotiable constraints.

---

# Functional Requirements

Describe expected behavior, business flows, processing logic, validations, and authorization behavior.

---

# Edge Cases

List invalid inputs, concurrency scenarios, stale updates, retries, empty states, race conditions, partial failures, authorization failures, and duplicate submissions.

---

# Acceptance Criteria

Define deterministic, testable, implementation-verifiable completion criteria.

---

# English Test Cases

Write human-readable test cases focused on business correctness, regression prevention, authorization, edge cases, and contract preservation.

---

# Contract Preservation Requirements

Define response fields, frontend assumptions, socket payload expectations, API semantics, and event contracts that must remain unchanged.

---

# Technical Constraints

Define stack, frameworks, infrastructure constraints, deployment assumptions, performance expectations, and library restrictions.

---

# Implementation Notes

Provide architectural guidance, sequencing recommendations, transaction boundaries, idempotency considerations, consistency expectations, polling/socket synchronization expectations, and caching constraints.

---

# Risks

Describe concurrency risks, stale data risks, production risks, scaling concerns, and migration concerns.

---

# Rollback Strategy

Define rollback expectations, migration rollback assumptions, safe revert strategy, and feature disablement strategy if applicable.

---

# Sanity Checklist

- [ ] Existing frontend still works
- [ ] Contracts preserved
- [ ] No unrelated files modified
- [ ] Authorization enforced
- [ ] No breaking migrations introduced
- [ ] Tests pass
- [ ] No secrets introduced

---

# Spec Quality Self-Assessment Checklist

- [ ] Business context is fully understandable
- [ ] Existing system behavior is clearly explained
- [ ] Backward compatibility requirements are explicit
- [ ] API contracts are protected
- [ ] Frontend expectations are protected
- [ ] Edge cases are explicitly listed
- [ ] Authorization expectations are defined
- [ ] Scope creep is prevented
- [ ] Technical constraints are clear
- [ ] Acceptance criteria are testable
- [ ] English test cases are sufficient
- [ ] Another implementation agent could execute this safely
- [ ] The spec minimizes ambiguity
- [ ] The spec is modular and reviewable
- [ ] The spec avoids unnecessary redesigns
- [ ] Risks are documented
- [ ] Rollback expectations are documented

---

# Commands

List relevant executable commands, such as tests, lint, build, migrations, and local startup.

---

# Automated Test Plan

Include this section only when TDD mode is enabled.

Before filling this section:

- inspect the product PRD
- inspect related specs
- inspect relevant code
- ask layman-friendly practical questions
- wait for answers

## Test Data

Define realistic data needed for tests.

If existing database data would help, provide optional read-only SQL for pgAdmin.

## Unit Test Scenarios

List isolated logic tests.

## Integration Test Scenarios

List tests for multiple backend pieces working together.

## Functional Test Scenarios

List user-observable backend behavior tests.

## Backward Compatibility Test Scenarios

List tests proving existing behavior remains intact.

## Edge Case Test Scenarios

List invalid, unusual, duplicate, stale, concurrent, empty, and failure cases.

## Out Of Scope

By default, exclude:

- browser E2E tests
- UI automation
- load testing
- implementation code

---

# Implementation Report

Status: not implemented yet.

Append implementation summary here after the feature is built.

Include:

- implementation status
- files changed
- commands run
- verification results
- known blockers
- important implementation notes

---

# QA Review Report

Status: not requested yet.

When QA is requested, append the full QA review here and move this same spec file to:

```txt
docs/ai/specs/qa_review_done/<feature_name>.md
```

Do not create a standalone QA report file.

---

# QA Changes Implemented

Status: not applicable yet.

When selected QA findings are implemented, append:

- requested QA actions
- findings fixed
- findings skipped and why
- files changed
- verification performed
- remaining risks

Then move this same spec file to:

```txt
docs/ai/specs/qa_changes_implemented/<feature_name>.md
```

If QA is approved with no code changes, record that decision here.

---

# Current System Summary

Update this section after implementation and after QA changes.

Describe the current behavior of the system in plain English.

---

# Final Verification Report

Append final verification status here.

Include:

- build status
- unit test status
- integration/functional/e2e status where relevant
- manual checks
- blockers
- residual risks

---

# Change History

Track lifecycle movement and important decisions.

Example:

- Created in `docs/ai/specs/proposed/`.
- Approved and moved to `docs/ai/specs/approved/`.
- Implemented and moved to `docs/ai/specs/implemented/`.
- QA reviewed and moved to `docs/ai/specs/qa_review_done/`.
- QA changes implemented and moved to `docs/ai/specs/qa_changes_implemented/`.
