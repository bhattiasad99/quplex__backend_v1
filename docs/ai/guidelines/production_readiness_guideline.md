# Production Readiness Guideline

Use this guideline for specs, QA reviews, security reviews, and release readiness checks.

## Production Readiness Areas

Review:

- correctness
- backward compatibility
- data integrity
- security
- observability
- performance
- scalability
- rollback
- deployment risk
- operational ownership

## Questions To Answer

- Can this be deployed without breaking existing clients?
- What happens if the deploy partially fails?
- What happens if the database migration fails?
- Can the change be rolled back safely?
- Are logs useful without exposing sensitive data?
- Are errors normalized through the existing response pattern?
- Are retries safe?
- Are duplicate requests safe?
- Are concurrent requests safe?
- Does the implementation degrade gracefully when dependencies fail?

## Verification

Prefer:

- build
- unit tests
- e2e tests
- targeted manual verification
- static review when runtime execution is unavailable

Always document what was and was not verified.
