# Feature Name

---

# Feature Specification Reference

Reference:

- spec document path:
- related docs:
- related APIs:

---

# Business Context Understanding

Explain what the business/system does, how users interact with it, why this feature exists, and how it fits into the larger workflow.

---

# Feature Understanding

Explain what the feature does, intended user behavior, expected workflow, affected systems, APIs, frontend behavior, database behavior, and async/event behavior.

---

# User Personas

Generate realistic personas. Each persona should describe behavior, goals, risk patterns, and usage patterns.

---

# Generated Test Data

Generate realistic test data based on business domain, edge cases, invalid states, concurrency scenarios, and large-scale scenarios.

---

# Test Strategy

Generate unit, integration, functional, E2E, and regression testing strategy.

Explain what should be tested, why, risk level, and important flows.

---

# English Test Cases

Generate human-readable test cases focused on business correctness, regression prevention, backward compatibility, authorization, edge cases, concurrency, and scalability.

---

# Code Review

Review architecture quality, readability, maintainability, scalability, modularity, coupling, transaction safety, concurrency safety, async safety, event consistency, naming clarity, separation of concerns, and future extensibility.

---

# Backward Compatibility Review

Verify API contracts, response fields, frontend expectations, event payloads, existing workflows, and database semantics.

Explicitly identify potential breaking changes.

---

# Edge Case Review

Analyze concurrency issues, stale updates, retries, race conditions, partial failures, authorization bypasses, invalid states, duplicate requests, and rollback inconsistencies.

---

# Scalability Review

Analyze large dataset handling, N+1 query risks, expensive loops, memory risks, transaction scope, polling/socket scaling, async processing risks, queue/event risks, and database performance risks.

---

# Production Risk Review

Analyze production outage risks, migration risks, stale state risks, deployment risks, rollback risks, hidden coupling risks, caching risks, and data integrity risks.

---

# Findings Summary

Categorize findings as:

- Critical
- High
- Medium
- Low
- Suggestions

---

# Recommended Fixes

Provide prioritized fixes, architectural recommendations, safety recommendations, and maintainability improvements.

Avoid unnecessary rewrites unless truly required.

---

# QA Final Verdict

Choose one:

- PASS
- PASS WITH CONCERNS
- FAIL

Explain reasoning clearly.

---

# QA Self-Assessment Checklist

- [ ] Business context is fully understood
- [ ] Feature behavior is fully understood
- [ ] User workflows are understood
- [ ] Edge cases were reviewed
- [ ] Backward compatibility was reviewed
- [ ] Scalability was reviewed
- [ ] Production risks were reviewed
- [ ] Code quality was reviewed
- [ ] Architecture quality was reviewed
- [ ] Future extensibility was reviewed
- [ ] Regression risks were reviewed
- [ ] Findings are actionable
- [ ] Review avoids shallow assumptions
- [ ] Test strategy is sufficient
- [ ] Test cases are realistic
