# Automated Testing Guideline

Use this guideline with `docs/ai/agents/automated_testing_agent.md`.

## Purpose

Automated test planning turns product requirements and feature specs into clear test scenarios before or alongside implementation.

The goal is to help implementation agents and developers know what must be covered by unit, integration, and functional tests.

This guideline does not cover E2E tests.

## Required Inputs

Read:

- `AGENTS.md`
- `docs/ai/specs/product/PRD.md`, if it exists
- `docs/ai/specs/product/PRD.agent-summary.md`, if it exists
- referenced feature spec in `docs/ai/specs/`
- API contract guideline
- relevant existing implementation files, when current behavior matters

If the user has not provided an exact spec path, ask them which feature they want and which spec in `docs/ai/specs/` should be treated as the source of truth before generating final tests.

## Independent Inspection First

Before asking questions or writing final tests, inspect the codebase independently.

Read relevant:

- routes
- controllers
- services
- DTOs
- entities
- guards
- filters
- interceptors
- existing unit tests
- existing e2e or functional tests
- API contract docs

The testing agent must not simply repeat the developer agent's understanding. If the developer agent misunderstood the feature, the testing agent should catch that through code inspection and human clarification.

## Human Question Checkpoint

Before generating final test cases, ask practical questions in layman terms.

Question rules:

- Prefer yes/no, single-word, or short-answer questions.
- Ask useful questions, not performative questions.
- Ask more questions when feature correctness depends on user behavior, roles, permissions, tenant boundaries, data state, or edge cases.
- Ask fewer questions for tiny mechanical changes.
- Make the questions easy for a product owner or non-engineer to answer.
- Prioritize feature correctness over speed.

Tiny change example:

```txt
Quick check before I write tests:

1. Should both `username` and `user_name` work temporarily? yes/no
2. Should API responses stop sending `username` immediately? yes/no
3. Is this backend only, or frontend too? backend/frontend/both
```

Larger feature example:

```txt
Before I write the test plan, please answer in short form:

1. Can inactive users log in? yes/no
2. Should wrong email and wrong password show the same error? yes/no
3. Can one user log in on multiple devices? yes/no
4. Should failed logins be rate-limited? yes/no
5. Who uses this first? clinic staff/clinic admin/Quplex admin/all
6. Should users need email verification before login? yes/no
```

## Optional SQL Data Collection

When existing data would improve test quality, provide a read-only SQL command the user can copy into pgAdmin.

The SQL should:

- be a `SELECT`
- be small and focused
- avoid modifying data
- ask the user to mask sensitive values before sharing

Example:

```sql
SELECT id, email, status, organization_id, created_at
FROM users
ORDER BY created_at DESC
LIMIT 20;
```

Use SQL requests for data-heavy behavior such as roles, organizations, forms, SOPs, trainings, audit logs, and migrations. Skip SQL when it would not materially improve test design.

## Test Levels

### Unit Test Scenarios

Use unit tests for isolated logic.

Cover:

- pure business rules
- validation helpers
- service branching logic
- transformations
- authorization decision helpers
- error mapping
- idempotency rules

Unit tests should avoid real databases and network calls.

### Integration Test Scenarios

Use integration tests for multiple backend pieces working together.

Cover:

- service plus repository/database behavior
- controller plus service behavior where useful
- TypeORM entity assumptions
- transaction behavior
- config-dependent behavior
- shared interceptors/filters when relevant

Integration tests may use a test database or mocked infrastructure depending on project setup.

### Functional Test Scenarios

Use functional tests for user-observable backend behavior without full browser E2E automation.

Cover:

- HTTP request and response behavior
- API versioned routes under `/api/v1`
- status codes
- response envelope
- validation errors
- authorization failures
- happy path user workflows
- backward compatibility

Functional tests should read like plain user/system behavior, not implementation details.

## Required Coverage Areas

Always consider:

- happy path
- invalid input
- missing input
- malformed input
- authorization failure
- forbidden access
- not found behavior
- duplicate requests
- stale data
- concurrent requests
- empty state
- large input or large result sets
- database failure or dependency failure
- backward compatibility
- API versioning
- response envelope stability

## Test Data Rules

Test data should be realistic and domain-specific.

Include:

- normal valid records
- invalid records
- boundary values
- duplicate values
- unauthorized users
- users with different roles
- missing or expired tokens when auth applies
- records owned by different users or tenants when relevant

Avoid:

- vague placeholders like "test data"
- only happy-path examples
- unrealistic values that hide business behavior

## Output Expectations

Generated test cases should include:

- plain-English scenario name
- test level: unit, integration, or functional
- preconditions
- input/action
- expected result
- risk covered
- notes about mocks, database, or dependencies

By default, automated test planning should be appended to the relevant spec file when one exists. Create a separate `docs/ai/test_cases/<feature_name>.md` only when the user explicitly asks for a separate test-case document or no spec exists.

## Example: Simple Login Feature

Feature summary:

```txt
Users can log in with email and password.
Successful login returns an access token in the standard response envelope.
Invalid credentials return 401.
Login route is POST /api/v1/auth/login.
```

Example test data:

```txt
Valid user:
- email: user@example.com
- password: CorrectPassword123
- status: active

Inactive user:
- email: inactive@example.com
- password: CorrectPassword123
- status: inactive

Unknown user:
- email: missing@example.com
- password: CorrectPassword123
```

Example plain-English test cases:

1. Functional: Valid active user can log in through `POST /api/v1/auth/login`.
   - Preconditions: user exists and password is correct.
   - Action: submit email and password.
   - Expected: response status is 200, `error` is false, `body` contains an access token, and the response envelope includes `AppName`, `Version`, `status`, `error`, `body`, and `message`.
   - Risk covered: basic login workflow and response contract.

2. Functional: Unknown email cannot log in.
   - Preconditions: no user exists with the submitted email.
   - Action: submit email and password.
   - Expected: response status is 401 and response does not reveal whether the email exists.
   - Risk covered: account enumeration and auth correctness.

3. Unit: Password comparison rejects the wrong password.
   - Preconditions: password hash exists for a user.
   - Action: compare an incorrect password.
   - Expected: comparison returns false and no token is created.
   - Risk covered: authentication correctness.

4. Integration: Inactive user cannot receive a token.
   - Preconditions: inactive user exists in the database.
   - Action: submit correct credentials.
   - Expected: login fails with 403 or the specified inactive-account error.
   - Risk covered: database state and business rule enforcement.

5. Functional: Missing password returns validation error.
   - Preconditions: none.
   - Action: submit email without password.
   - Expected: response status is 400 using the standard error envelope.
   - Risk covered: input validation and response contract.

## Final Quality Bar

Before finalizing, verify:

- test cases are tied to the product PRD and feature spec
- unit, integration, and functional coverage are separated
- E2E tests are not included
- edge cases are explicit
- backward compatibility is covered
- `/api/v1` route expectations are covered when API behavior is involved
- standard response envelope is covered when HTTP behavior is involved
- test data is realistic
- a developer or AI coding agent could implement tests from the document
