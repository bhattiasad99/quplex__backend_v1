# Feature Name

---

# Source Documents

Reference:

- product PRD:
- product PRD summary:
- feature spec:
- related API contract:
- related implementation files:

---

# Feature Understanding

Describe the feature in plain English.

Include:

- who uses it
- why it exists
- main workflow
- affected API routes
- affected data
- important business rules

---

# Assumptions And Clarifications

List confirmed assumptions.

List open questions if anything remains unclear.

---

# Test Data

Provide realistic test data.

Include:

- valid records
- invalid records
- boundary values
- duplicate values
- unauthorized users or roles
- stale or conflicting records
- large or unusual inputs when relevant

---

# Unit Test Scenarios

List isolated logic tests.

For each case include:

- scenario
- preconditions
- input/action
- expected result
- risk covered

---

# Integration Test Scenarios

List tests for multiple backend pieces working together.

For each case include:

- scenario
- preconditions
- input/action
- expected result
- database or dependency notes
- risk covered

---

# Functional Test Scenarios

List user-observable backend behavior tests.

For each case include:

- scenario
- preconditions
- request/action
- expected status
- expected response envelope/body
- risk covered

---

# Backward Compatibility Test Scenarios

List tests proving existing behavior remains intact.

Cover:

- existing routes
- response envelope
- status codes
- field names
- validation behavior
- API versioning

---

# Edge Case Test Scenarios

Cover:

- invalid input
- missing input
- malformed input
- duplicate requests
- stale data
- concurrent requests
- empty state
- not found behavior
- dependency failure
- database failure

---

# Out Of Scope

List what this test document does not cover.

By default, exclude:

- browser E2E tests
- UI automation
- load testing
- implementation code

---

# Implementation Notes For Test Writers

Add notes about mocks, fixtures, database setup, factories, or existing test helpers.

---

# Test Plan Self-Assessment Checklist

- [ ] Product PRD was considered
- [ ] Feature spec was considered
- [ ] Unit scenarios are included
- [ ] Integration scenarios are included
- [ ] Functional scenarios are included
- [ ] E2E scenarios are excluded
- [ ] Backward compatibility is covered
- [ ] API versioning is covered when relevant
- [ ] Response envelope is covered when relevant
- [ ] Authorization is covered when relevant
- [ ] Edge cases are covered
- [ ] Test data is realistic
- [ ] Cases are understandable in plain English
- [ ] A developer or AI agent could implement tests from this document

---

# Template Usage Example: Simple Login

This example shows the expected level of plain-English detail. Do not include this example in generated feature test documents unless the feature is login.

Feature:

```txt
Users log in with email and password through POST /api/v1/auth/login.
Successful login returns the standard response envelope with an access token in body.
Invalid credentials return 401 without revealing whether the email exists.
```

Example test data:

```txt
Active user:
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

Example test cases:

1. Functional: Active user logs in successfully.
   - Preconditions: active user exists and password is correct.
   - Action: submit `POST /api/v1/auth/login` with email and password.
   - Expected result: response status is 200, `error` is false, response envelope includes `AppName`, `Version`, `status`, `error`, `body`, and `message`, and `body` contains an access token.
   - Risk covered: main login workflow and response contract.

2. Functional: Unknown user cannot log in.
   - Preconditions: no user exists with the submitted email.
   - Action: submit login request.
   - Expected result: response status is 401 and the response does not reveal whether the email exists.
   - Risk covered: authentication correctness and account enumeration prevention.

3. Unit: Wrong password is rejected.
   - Preconditions: password hash exists for a user.
   - Action: compare an incorrect password.
   - Expected result: password check fails and no token is created.
   - Risk covered: credential validation.

4. Integration: Inactive user cannot receive a token.
   - Preconditions: inactive user exists in the database.
   - Action: submit correct credentials.
   - Expected result: login fails with the specified inactive-account error and no token is created.
   - Risk covered: database state and business rule enforcement.

5. Functional: Missing password returns validation error.
   - Preconditions: none.
   - Action: submit email without password.
   - Expected result: response status is 400 using the standard error envelope.
   - Risk covered: input validation and error contract.
