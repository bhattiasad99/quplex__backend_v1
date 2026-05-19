# Feature Name

---

# Security Review Scope

Describe reviewed feature, files, APIs, data flows, auth boundaries, and referenced specs/docs.

---

# Business And Data Sensitivity Context

Explain what the feature does, who uses it, what data it handles, and what would be harmful if exposed or modified.

---

# Trust Boundaries

Identify users, services, external systems, database boundaries, tenant boundaries, and privileged operations.

---

# Authentication Review

Review login/session/token requirements and whether unauthenticated access is possible.

---

# Authorization Review

Review ownership checks, role checks, tenant isolation, privilege escalation risks, and bypass scenarios.

---

# Input Validation Review

Review DTOs, validation rules, malformed payloads, injection risks, file/upload risks, and parameter abuse.

---

# Data Exposure Review

Review response payloads, error messages, logs, internal IDs, PII, secrets, tokens, and sensitive fields.

---

# Database And Query Safety

Review query construction, ORM usage, cross-tenant filtering, transaction safety, and data integrity risk.

---

# Abuse And Rate Limit Review

Review brute force, spam, replay, duplicate request, enumeration, and resource exhaustion risks.

---

# Dependency And Configuration Review

Review new dependencies, environment variables, secrets handling, defaults, and production config assumptions.

---

# Threat Scenarios

List realistic attack or misuse scenarios and expected mitigations.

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

Provide prioritized security fixes and hardening recommendations.

---

# Security Final Verdict

Choose one:

- PASS
- PASS WITH CONCERNS
- FAIL

Explain reasoning clearly.

---

# Security Self-Assessment Checklist

- [ ] Authentication reviewed
- [ ] Authorization reviewed
- [ ] Tenant/user boundaries reviewed
- [ ] Input validation reviewed
- [ ] Data exposure reviewed
- [ ] Secrets handling reviewed
- [ ] Error leakage reviewed
- [ ] Database/query safety reviewed
- [ ] Abuse/rate-limit risks reviewed
- [ ] Dependency/config risk reviewed
- [ ] Findings are actionable
- [ ] Review avoids unsupported assumptions
