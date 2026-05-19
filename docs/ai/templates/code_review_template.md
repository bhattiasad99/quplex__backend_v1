# Feature Name

---

# Code Review Reference

Reference:

- spec document path:
- implementation files reviewed:
- tests reviewed:
- commands run:

---

# Feature Scope Understanding

Summarize the intended feature behavior from the spec and any implementation report or related documentation.

---

# Implementation Map

List the relevant controllers, services, modules, DTOs, entities, tests, shared helpers, and infrastructure files involved in the feature.

---

# Executive Summary

Summarize the overall code quality, release readiness, major risks, and strongest parts of the implementation.

---

# Findings Summary

Categorize findings as:

- Critical
- High
- Medium
- Low
- Suggestions

---

# Detailed Findings

For each finding, include:

```txt
Severity:
Affected file or behavior:
Problem:
Why it matters:
Recommended fix:
```

---

# Architecture And Module Boundaries Review

Review NestJS module structure, controller/service separation, provider responsibilities, shared infrastructure usage, and coupling.

---

# SOLID Principles Review

Review single responsibility, open/closed design, interface boundaries, dependency inversion, and whether abstractions are useful.

---

# Reusability And Duplication Review

Review duplicated logic, helper extraction opportunities, premature abstraction, and future reuse concerns.

---

# Scalability And Performance Review

Review query patterns, pagination, relation loading, loops, memory behavior, concurrency behavior, transaction scope, and large-data readiness.

---

# Naming And File Organization Review

Review file names, class names, method names, DTO names, entity names, test names, folder structure, and consistency with existing conventions.

---

# API Contract And Error Handling Review

Review route shape, request/response DTOs, status codes, response envelope consistency, validation, exceptions, and backward compatibility.

---

# Data Access And Persistence Review

Review TypeORM usage, entity design, migrations or schema concerns, indexes, nullability, defaults, uniqueness, and transaction/data integrity behavior.

---

# Test Coverage Review

Review existing tests, missing unit/integration/e2e coverage, regression risks, and recommended test additions.

---

# Production Readiness Review

Review logging, configuration, observability, failure modes, rollout risks, rollback risks, and operational concerns.

---

# Recommended Fix Order

List fixes in the order they should be addressed.

---

# Code Review Verdict

Choose one:

- PASS
- PASS WITH CONCERNS
- NEEDS CHANGES
- BLOCKED

Explain reasoning clearly.

---

# Code Review Self-Assessment Checklist

- [ ] Referenced spec was read
- [ ] Implementation files were identified
- [ ] Tests were reviewed
- [ ] Architecture and module boundaries were reviewed
- [ ] SOLID principles were reviewed
- [ ] Reusability and duplication were reviewed
- [ ] Scalability and performance were reviewed
- [ ] Naming and file organization were reviewed
- [ ] API contracts and error handling were reviewed
- [ ] Data access and persistence were reviewed
- [ ] Production readiness was reviewed
- [ ] Findings are actionable
- [ ] Verdict is justified
