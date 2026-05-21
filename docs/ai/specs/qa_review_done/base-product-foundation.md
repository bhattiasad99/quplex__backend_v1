# Base Product Foundation Spec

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

Set up the base product foundation for the Quplex NestJS backend so future product modules are built on consistent shared patterns instead of ad hoc structure.

This foundation exists before larger MVP modules such as authentication, organizations, users, roles, forms, SOPs, trainings, AI agents, automations, task manager, and audit logging.

Business outcome:

- Future implementation agents have clear places to add configuration, database, logging, common helpers, shared HTTP behavior, and versioned API modules.
- Quplex can grow as a SaaS backend without repeatedly redesigning cross-cutting infrastructure.
- API responses, validation behavior, logs, database connection behavior, and runtime errors become predictable early.

---

# Scope

Included:

- Product-oriented backend folder structure.
- Environment configuration baseline.
- Database connection foundation using the existing TypeORM and PostgreSQL stack.
- Logging baseline using Nest's built-in `Logger`, wrapped behind reusable abstractions.
- Request logging with method, path, status code, duration, and useful safe request context where practical.
- Global error handling baseline using the existing response envelope.
- Global success response envelope preservation.
- Global validation plumbing using Nest's `ValidationPipe`.
- Common shared module patterns for constants, filters, interceptors, pipes, logging, config, and database utilities.
- Dedicated health endpoint:

```txt
GET /api/v1/health
```

- Tests for root route, v1 root route, health route, response envelopes, missing database configuration, request logging, validation behavior, and error normalization.

Recommended target structure:

```txt
src/common/
src/common/filters/
src/common/interceptors/
src/common/logging/
src/common/pipes/
src/common/responses/
src/config/
src/database/
src/v1/
src/v1/health/
```

Existing v1 routing may remain under `src/v1` and should be reorganized only as needed to support the foundation cleanly.

---

# Non Goals

Do not:

- implement authentication
- implement users, organizations, roles, permissions, forms, SOPs, trainings, automations, AI agents, audit logs, tasks, CAPA, FMEA, or compliance modules
- add database entities
- add example entities
- add migrations
- persist logs to the database yet
- build the future event bus yet
- add a third-party logger package
- add a queue system
- add external monitoring services
- change the public success or error response envelope fields
- remove `GET /`
- remove `GET /api/v1`
- introduce `/api/v2`
- change TypeORM to use `synchronize: true`
- install new npm packages
- create browser E2E tests

---

# Existing System Context

Current stack:

- NestJS 11
- TypeScript
- TypeORM with PostgreSQL
- `@nestjs/config`
- Jest and Supertest

Current dependency state:

- `@nestjs/config` already exists.
- `@nestjs/typeorm` already exists.
- `pg` already exists.
- No new package is required for this foundation.

Current routes:

```txt
GET /
GET /api/v1
```

Current route behavior:

- `GET /` returns `"Hello World!"` from `AppService` at direct controller level.
- `GET /api/v1` returns the v1 identity payload:

```ts
{
  version: 'v1',
  message: 'Quplex API v1',
}
```

Current global response behavior:

- `src/main.ts` registers `GlobalExceptionFilter`.
- `src/main.ts` registers `ResponseInterceptor`.
- Successful HTTP responses are wrapped in:

```ts
{
  AppName: string;
  Version: string;
  status: number;
  error: false;
  body: unknown;
  message: string;
}
```

- Error HTTP responses are wrapped in:

```ts
{
  AppName: string;
  Version: string;
  status: number;
  error: true;
  body: unknown;
  message: string;
}
```

Current constants:

- `APP_NAME = 'Quplex by Hilbert Labs'`
- `APP_VERSION = '1.0.0'`

Current database behavior:

- `AppModule` imports `ConfigModule.forRoot`.
- `AppModule` imports `TypeOrmModule.forRootAsync`.
- `DB_URL` is required.
- Missing `DB_URL` throws:

```txt
DB_URL is required to connect to the database.
```

- TypeORM uses:

```ts
{
  type: 'postgres',
  url: dbUrl,
  autoLoadEntities: true,
  synchronize: false,
}
```

Current tests:

- Unit tests cover root controller behavior.
- Unit tests cover v1 controller behavior.
- E2E tests cover `GET /`, `GET /api/v1`, and unknown v1 route behavior without requiring live database setup.

Product context:

- Quplex is an AI-first QMS SaaS.
- MVP needs authentication, organizations, dynamic roles, forms, SOPs, trainings, AI agents, automations, tasks, and audit logging later.
- Strong auditability and tenant data isolation are important future constraints.
- AI must not mutate important compliance records without human approval in later features.

---

# Hard Rules

- `GET /` must remain available.
- `GET /api/v1` must remain available.
- Add `GET /api/v1/health`.
- Product API routes must remain under `/api/v1`.
- Keep response envelope fields:
  - `AppName`
  - `Version`
  - `status`
  - `error`
  - `body`
  - `message`
- Runtime success responses must continue to use `ResponseInterceptor`.
- Runtime error responses must continue to use `GlobalExceptionFilter`.
- App startup must fail when `DB_URL` is missing in all environments, including local development and tests that load the real `AppModule`.
- Do not enable `synchronize: true`.
- Do not add database entities or example entities.
- Do not persist logs yet.
- Use Nest's built-in `Logger` for now.
- Wrap logging behind reusable services/interfaces so later persistent logging or an internal event bus can be added without rewriting feature modules.
- Do not log secrets, passwords, authorization tokens, cookies, raw request bodies, or full database URLs.
- Use global validation plumbing for future DTOs.
- Do not add external packages.

---

# Functional Requirements

1. Product structure
   - Create a stable product folder structure for shared code.
   - Move or organize shared response/error code under `src/common` where practical.
   - Keep public behavior unchanged while reorganizing.
   - Keep `src/v1` as the API v1 area.

2. Environment configuration
   - Keep `ConfigModule` global.
   - Load environment files in the existing priority:

```ts
['.env.local', `.env.${process.env.NODE_ENV ?? 'development'}`, '.env']
```

   - Create a reusable config layer under `src/config`.
   - Document and enforce required environment variables.
   - `DB_URL` must be required for the real application module.
   - Missing `DB_URL` must fail fast with a clear error.
   - Do not print full `DB_URL` values in logs or errors.

3. Database foundation
   - Create a reusable database module/config under `src/database`.
   - Keep TypeORM configured for PostgreSQL.
   - Keep `autoLoadEntities: true`.
   - Keep `synchronize: false`.
   - Do not add entities.
   - Do not add migrations in this epic.
   - Make it obvious where future entities and migrations belong.

4. Logging foundation
   - Create a reusable logging module under `src/common/logging` or an equivalent shared location.
   - Use Nest's built-in `Logger` internally.
   - Provide an injectable logging abstraction for future feature services.
   - Provide request logging as a global interceptor or middleware.
   - Request logs should include, where safely available:
     - HTTP method
     - request path or original URL
     - response status code
     - duration in milliseconds
     - request id if present or generated
     - remote IP if available
     - user agent if available
   - Request logs must not include raw request body, credentials, cookies, authorization headers, or secrets.
   - Logging design must allow future log persistence or event bus publishing by changing the logging provider rather than editing every feature service.

5. Health endpoint
   - Add:

```txt
GET /api/v1/health
```

   - The endpoint should confirm the backend process is running.
   - The endpoint should return a small body suitable for uptime checks.
   - Recommended body:

```ts
{
  status: 'ok',
  service: 'quplex-backend',
  version: '1.0.0',
  timestamp: '<ISO timestamp>'
}
```

   - Runtime response must still be wrapped in the standard success envelope.
   - Health must not expose secrets, DB URLs, stack traces, host internals, or tenant data.
   - This epic does not require a database ping unless implementation can do so safely without making the basic process health check fragile.

6. Global validation
   - Register a global `ValidationPipe` in `main.ts`.
   - Use a production-safe baseline:

```ts
{
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
}
```

   - Validation errors must be normalized by the global exception filter into the standard error envelope.
   - Do not add DTO-heavy product routes in this epic only to demonstrate validation.
   - Add a minimal internal test-only or foundation-safe validation path only if needed for meaningful automated coverage.

7. Error handling baseline
   - Keep the existing global exception filter behavior.
   - Preserve Bad Gateway to Service Unavailable normalization if it remains present.
   - Ensure validation, not found, and internal errors are returned in the standard envelope.
   - Do not leak stack traces to clients.
   - Log unexpected server errors through the logging abstraction where practical.

8. Response envelope baseline
   - Keep the existing success response envelope.
   - Keep support for controller results shaped as:

```ts
{
  body: unknown;
  message: string;
}
```

   - Preserve default success message behavior for simple return values.

9. Bootstrap
   - Keep `process.env.PORT ?? 3000`.
   - Register global filter, interceptor, request logging, and validation in one clear bootstrap path.
   - Avoid duplicating bootstrap setup in unrelated files.

---

# Edge Cases

- Missing `DB_URL` must fail fast with the clear existing message or an intentionally improved equivalent.
- Invalid `DB_URL` may fail during database connection; do not mask the failure as successful startup.
- Tests that intentionally compile lightweight modules may avoid real database connection when they are not testing database startup.
- Tests that compile the real `AppModule` must provide `DB_URL`.
- `GET /api/v1/health` must not shadow `GET /api/v1`.
- `GET /api/v1/health/unknown` should return a standard 404 envelope.
- Request logging must still log failed requests.
- Request logging must not crash if request headers are missing.
- Request logging must not crash if `user-agent`, IP, or request id are unavailable.
- Request duration should still be recorded when the route throws an exception.
- Validation errors with array messages must become a readable response message.
- Unknown thrown errors must become a 500 envelope without exposing stack traces.
- If a controller returns `null` or `undefined`, the response envelope body should remain stable and not break clients.
- Reorganizing files must not break imports or tests.
- No code should assume a tenant, user, or auth context exists yet.

---

# Acceptance Criteria

- `src/common` exists and contains shared cross-cutting backend patterns.
- `src/config` exists and contains reusable configuration code.
- `src/database` exists and contains reusable database configuration/module code.
- `src/v1` remains the version 1 API area.
- `GET /` still works.
- `GET /api/v1` still works.
- `GET /api/v1/health` works.
- Runtime success responses keep the standard envelope fields.
- Runtime error responses keep the standard envelope fields.
- Missing `DB_URL` fails real app startup/module compilation clearly.
- Database config uses PostgreSQL, `autoLoadEntities: true`, and `synchronize: false`.
- No entities are added.
- No migrations are added.
- Global validation is registered.
- Unknown fields in DTO-backed requests are rejected once DTO routes exist.
- Logging uses Nest's built-in `Logger` through a reusable abstraction.
- Request logs include method, path, status code, and duration.
- Request logs avoid secrets and raw bodies.
- Tests cover the foundation behavior.
- `npm run build` passes after implementation.
- `npm run test` passes after implementation.
- `npm run test:e2e` passes after implementation or any required `DB_URL` blocker is documented.

---

# English Test Cases

1. Root route still responds.
   - Request: `GET /`
   - Expected: HTTP 200.
   - Expected envelope: `error` is `false`, `status` is `200`, and all standard envelope fields exist.

2. Version 1 root still responds.
   - Request: `GET /api/v1`
   - Expected: HTTP 200.
   - Expected envelope: `error` is `false`, `status` is `200`, and `body.version` is `v1`.

3. Health endpoint reports the service is running.
   - Request: `GET /api/v1/health`
   - Expected: HTTP 200.
   - Expected envelope: `error` is `false`, `body.status` is `ok`, and `body.timestamp` is an ISO timestamp.

4. Unknown v1 route returns the standard error envelope.
   - Request: `GET /api/v1/does-not-exist`
   - Expected: HTTP 404.
   - Expected envelope: `error` is `true`, `status` is `404`, and standard envelope fields exist.

5. Missing database URL fails startup clearly.
   - Setup: load the real app database configuration without `DB_URL`.
   - Expected: startup/module initialization fails with a clear `DB_URL` required error.

6. Database configuration is production-safe.
   - Inspect generated TypeORM options.
   - Expected: `type` is `postgres`, `autoLoadEntities` is `true`, and `synchronize` is `false`.

7. Request logging records useful request metadata.
   - Send a successful request.
   - Expected: log includes method, path, status code, and duration.
   - Expected: log does not include authorization header, cookies, passwords, or raw request body.

8. Request logging records failed requests.
   - Send a request to an unknown route.
   - Expected: log includes method, path, 404 status, and duration.

9. Validation rejects unexpected fields.
   - Send a request to a DTO-backed route with an extra field when such a route exists for testing.
   - Expected: HTTP 400 with the standard error envelope.

10. Internal errors are normalized.
    - Trigger an unexpected thrown error in a controlled test route or filter unit test.
    - Expected: HTTP 500 with the standard error envelope and no stack trace in the client body.

---

# Contract Preservation Requirements

Preserve routes:

```txt
GET /
GET /api/v1
```

Add route:

```txt
GET /api/v1/health
```

Preserve success response envelope:

```ts
{
  AppName: string;
  Version: string;
  status: number;
  error: false;
  body: unknown;
  message: string;
}
```

Preserve error response envelope:

```ts
{
  AppName: string;
  Version: string;
  status: number;
  error: true;
  body: unknown;
  message: string;
}
```

Preserve response constants unless a separate approved spec changes branding/versioning:

```txt
AppName: Quplex by Hilbert Labs
Version: 1.0.0
```

Preserve database safety:

```ts
synchronize: false
```

No frontend-specific contract is known yet, but future frontend work should be able to rely on:

- `/api/v1` as the product API root.
- `/api/v1/health` as the health endpoint.
- Standard response envelope for success and errors.
- Validation failures returning the standard error envelope.

---

# Technical Constraints

- Use NestJS 11 patterns.
- Use TypeScript.
- Use TypeORM with PostgreSQL.
- Use `@nestjs/config`.
- Use Nest's built-in `Logger`.
- Do not add external packages.
- Do not edit dependency files for this epic.
- Do not add migrations.
- Do not add entities.
- Keep controllers thin.
- Put reusable logic in injectable providers/modules.
- Keep implementation compatible with future auth, tenant, audit, and event bus work.
- Keep logging abstractions synchronous/simple for now unless existing NestJS patterns require otherwise.
- Avoid circular dependencies between common, config, database, and v1 modules.

---

# Implementation Notes

Recommended sequence:

1. Create common structure.
   - Move response constants, interceptor, and global exception filter into `src/common` if the change can be done cleanly.
   - Update imports.
   - Keep behavior unchanged.

2. Create config structure.
   - Add a config helper or module under `src/config`.
   - Centralize required environment variable reading.
   - Keep `DB_URL` fail-fast behavior.

3. Create database structure.
   - Move TypeORM option creation into `src/database`.
   - Export a database module that `AppModule` imports.
   - Keep TypeORM options production-safe.

4. Create logging module.
   - Add an injectable logger abstraction.
   - Use Nest's built-in `Logger` internally.
   - Add request logging as an interceptor or middleware.
   - Prefer a provider interface that can later route log events to persistence or an event bus.

5. Register global bootstrap behavior.
   - Keep global exception filter.
   - Keep global response interceptor.
   - Add global validation pipe.
   - Add request logging globally.

6. Add health module.
   - Create `src/v1/health`.
   - Add `HealthController` and `HealthService`.
   - Register it under v1.
   - Keep response envelope behavior.

7. Update tests.
   - Prefer focused unit tests for config, database options, logging, filter, interceptor, health service, and health controller.
   - Keep e2e tests lightweight and deterministic.
   - If e2e tests use a lightweight module instead of real `AppModule`, add separate config/database tests for `DB_URL` behavior.

Logging design guidance:

- Use a small app-level log event shape internally, for example:

```ts
{
  level: 'log' | 'warn' | 'error' | 'debug';
  message: string;
  context?: string;
  metadata?: Record<string, unknown>;
}
```

- Do not overbuild persistence, queues, or event bus dispatch in this epic.
- Keep the public service methods generic enough that later persistence can subscribe to log events or replace the implementation.

Validation guidance:

- Register the pipe in bootstrap.
- Avoid introducing product DTOs.
- If a test-only DTO route is needed, keep it inside test setup rather than production product code.

---

# Risks

- Moving shared files may break imports if done too broadly.
- Request logging can leak sensitive data if headers or bodies are logged carelessly.
- Health checks can become noisy or fragile if they perform database work too early.
- Global validation can break future routes if DTOs are missing or incorrectly designed.
- Requiring `DB_URL` in all real startup paths can make local tests fail unless tests use lightweight modules or provide test env values.
- A logging abstraction can become over-engineered if it tries to solve persistence before the event bus/log storage design is approved.

---

# Rollback Strategy

Rollback should be a normal git revert of this foundation epic.

Expected rollback behavior:

- Existing `GET /` and `GET /api/v1` behavior should return to the previous implemented routing baseline.
- No database migrations need rollback because none are introduced.
- No data needs rollback because no entities or persistent logging are added.
- No package changes need rollback because no dependencies are added.

If only the logging baseline causes issues:

- Disable request logging registration while keeping the rest of the foundation.
- Keep service-level logging abstraction files in place only if they do not affect runtime behavior.

If only validation causes issues:

- Temporarily remove global `ValidationPipe` registration and document why before merging.

---

# Sanity Checklist

- [ ] Existing frontend still works
- [ ] Contracts preserved
- [ ] No unrelated files modified
- [ ] Authorization enforced where applicable
- [ ] No breaking migrations introduced
- [ ] Tests pass
- [ ] No secrets introduced
- [ ] `GET /` still works
- [ ] `GET /api/v1` still works
- [ ] `GET /api/v1/health` works
- [ ] `DB_URL` fail-fast behavior is covered
- [ ] Request logs do not expose secrets

---

# Spec Quality Self-Assessment Checklist

- [x] Business context is fully understandable
- [x] Existing system behavior is clearly explained
- [x] Backward compatibility requirements are explicit
- [x] API contracts are protected
- [x] Frontend expectations are protected
- [x] Edge cases are explicitly listed
- [x] Authorization expectations are defined as not applicable for this foundation
- [x] Scope creep is prevented
- [x] Technical constraints are clear
- [x] Acceptance criteria are testable
- [x] English test cases are sufficient
- [x] Another implementation agent could execute this safely
- [x] The spec minimizes ambiguity
- [x] The spec is modular and reviewable
- [x] The spec avoids unnecessary redesigns
- [x] Risks are documented
- [x] Rollback expectations are documented

---

# Commands

Run after implementation:

```bash
npm run build
npm run test
npm run test:e2e
```

Optional:

```bash
npm run lint
npm run test:cov
```

Notes:

- `npm run lint` uses `--fix` and may edit files.
- Tests or real app startup may require `DB_URL`.
- Do not run package installation commands for this epic.

---

# Automated Test Plan

TDD mode: enabled.

## Test Data

Environment values:

```txt
DB_URL=postgresql://quplex_test_user:quplex_test_password@localhost:5432/quplex_test
PORT=3000
NODE_ENV=test
```

The exact database does not need to exist for unit tests that only generate TypeORM options. Tests that initialize a real TypeORM connection need a reachable PostgreSQL test database or should be explicitly skipped/documented until the test database exists.

HTTP request examples:

```txt
GET /
GET /api/v1
GET /api/v1/health
GET /api/v1/does-not-exist
```

Sensitive logging test inputs:

```txt
Authorization: Bearer secret-token
Cookie: session=secret-cookie
User-Agent: QuplexTest/1.0
```

## Unit Test Scenarios

1. Config: required `DB_URL` is present.
   - Preconditions: config service returns a valid `DB_URL`.
   - Action: create database options.
   - Expected: options include `type: 'postgres'`, `url`, `autoLoadEntities: true`, and `synchronize: false`.
   - Risk covered: production-safe database setup.

2. Config: missing `DB_URL` fails clearly.
   - Preconditions: config service returns no `DB_URL`.
   - Action: create database options.
   - Expected: an error is thrown with a clear required `DB_URL` message.
   - Risk covered: hidden misconfiguration.

3. Health service returns safe process health.
   - Preconditions: app is running.
   - Action: call the health service directly.
   - Expected: returns `status: 'ok'`, service name, version, and ISO timestamp.
   - Risk covered: uptime checks and safe health payload.

4. Response interceptor wraps plain values.
   - Preconditions: controller returns a string.
   - Action: pass through interceptor.
   - Expected: envelope body contains the string and message is `Success`.
   - Risk covered: existing root behavior.

5. Response interceptor wraps body/message payloads.
   - Preconditions: controller returns `{ body, message }`.
   - Action: pass through interceptor.
   - Expected: envelope uses provided body and message.
   - Risk covered: future controller response consistency.

6. Exception filter normalizes HTTP exceptions.
   - Preconditions: a `BadRequestException` or `NotFoundException` is thrown.
   - Action: filter catches exception.
   - Expected: standard error envelope with matching status.
   - Risk covered: client contract stability.

7. Exception filter hides stack traces for unknown errors.
   - Preconditions: plain `Error` is thrown.
   - Action: filter catches exception.
   - Expected: 500 envelope without stack trace fields.
   - Risk covered: accidental internal data exposure.

8. Logger service delegates to Nest Logger.
   - Preconditions: logger dependency is mocked/spied.
   - Action: call log, warn, error, and debug methods.
   - Expected: built-in logger methods are called with expected context and metadata handling.
   - Risk covered: reusable logging abstraction.

9. Request logging sanitizer excludes secrets.
   - Preconditions: request contains authorization and cookie headers.
   - Action: build/log request metadata.
   - Expected: metadata does not include secret header values or raw body.
   - Risk covered: credential leakage in logs.

10. Request logging captures duration.
    - Preconditions: request passes through request logging.
    - Action: complete successful and failed request flows.
    - Expected: log metadata includes duration in milliseconds.
    - Risk covered: observability baseline.

## Integration Test Scenarios

1. App foundation module wiring compiles with required config.
   - Preconditions: `DB_URL` is provided or TypeORM connection is mocked using Nest testing utilities.
   - Action: compile module.
   - Expected: common, config, database, logging, and v1 modules resolve.
   - Risk covered: dependency injection wiring.

2. Real app module fails without `DB_URL`.
   - Preconditions: `DB_URL` is absent.
   - Action: compile/init the real app module path that creates database options.
   - Expected: clear failure.
   - Risk covered: environment drift.

3. Global validation pipe is registered in bootstrap setup.
   - Preconditions: app is created through the shared bootstrap setup or equivalent test helper.
   - Action: send invalid DTO-backed request in a test-only module.
   - Expected: 400 envelope.
   - Risk covered: future DTO safety.

4. Global exception filter and response interceptor work together.
   - Preconditions: test app registers both globals.
   - Action: call successful route and error route.
   - Expected: both use standard envelope.
   - Risk covered: cross-cutting runtime contract.

5. Request logging runs for successful and failed requests.
   - Preconditions: test app registers request logging.
   - Action: call `GET /api/v1/health` and an unknown route.
   - Expected: logging service receives entries for both.
   - Risk covered: operational diagnostics.

## Functional Test Scenarios

1. Root route remains available.
   - Preconditions: app test server is running.
   - Action: `GET /`
   - Expected: HTTP 200 with success envelope.
   - Risk covered: backward compatibility.

2. V1 root remains available.
   - Preconditions: app test server is running.
   - Action: `GET /api/v1`
   - Expected: HTTP 200 with `body.version = 'v1'`.
   - Risk covered: API version root compatibility.

3. Health endpoint returns running status.
   - Preconditions: app test server is running.
   - Action: `GET /api/v1/health`
   - Expected: HTTP 200 with `body.status = 'ok'`.
   - Risk covered: uptime/monitoring readiness.

4. Unknown endpoint returns envelope 404.
   - Preconditions: app test server is running.
   - Action: `GET /api/v1/unknown`
   - Expected: HTTP 404 with error envelope.
   - Risk covered: route miss behavior.

5. Health endpoint does not expose sensitive config.
   - Preconditions: app has `DB_URL`.
   - Action: `GET /api/v1/health`
   - Expected: response does not contain database URL, username, password, environment dump, headers, or stack traces.
   - Risk covered: secret exposure.

## Backward Compatibility Test Scenarios

1. Existing root unit test still passes.
   - Expected: direct controller behavior remains intentionally stable or tests are updated with explicit rationale.

2. Existing v1 unit test still passes.
   - Expected: `V1Controller.getRoot()` returns the same v1 identity payload.

3. Existing e2e root route behavior remains enveloped.
   - Expected: `GET /` response includes standard fields and `"Hello World!"` body unless a separately approved change updates root content.

4. Existing e2e v1 route behavior remains enveloped.
   - Expected: `GET /api/v1` response includes standard fields and v1 body.

5. Response constants remain unchanged.
   - Expected: `AppName` and `Version` match existing constants.

## Edge Case Test Scenarios

1. Missing request metadata does not break logging.
   - Preconditions: request lacks user-agent and request id.
   - Action: pass through request logger.
   - Expected: log succeeds without throwing.

2. Failed route is logged.
   - Preconditions: unknown route request.
   - Action: `GET /api/v1/nope`
   - Expected: 404 response and log entry.

3. Thrown error is logged and normalized.
   - Preconditions: controlled test route throws.
   - Action: request route.
   - Expected: 500 envelope and error log entry.

4. Extra DTO field is rejected.
   - Preconditions: test-only DTO route exists.
   - Action: send extra field.
   - Expected: 400 envelope.

5. Health timestamp is valid.
   - Preconditions: app is running.
   - Action: `GET /api/v1/health`
   - Expected: timestamp parses as a valid ISO date string.

6. Database options never enable synchronize.
   - Preconditions: any environment.
   - Action: generate database options.
   - Expected: `synchronize` is always `false`.

## Out Of Scope

- Browser E2E tests
- UI automation
- Load testing
- Database migration tests
- Persistent log storage tests
- Event bus tests
- Authenticated user context tests
- Tenant isolation tests
- Product module tests for auth, organizations, users, forms, SOPs, trainings, AI agents, automations, or tasks

---

# Implementation Report

Status: implemented.

Implemented on: 2026-05-20.

## Implementation Summary

- Added a reusable shared foundation under `src/common`.
- Moved response constants, response interceptor, and global exception filter into common subfolders while preserving old root-level compatibility exports.
- Added `src/config` with global config module and required environment helper.
- Added `src/database` with reusable TypeORM option creation and database module.
- Preserved PostgreSQL, `autoLoadEntities: true`, and `synchronize: false`.
- Preserved fail-fast `DB_URL` behavior.
- Added a reusable logging module using Nest's built-in `Logger`.
- Added request logging interceptor with method, path, status code, duration, request id, IP, and user-agent metadata.
- Kept request logging secret-safe by not logging raw bodies, cookies, authorization headers, or full request headers.
- Added global bootstrap registration in `src/app-bootstrap.ts`.
- Registered global exception filter, request logging interceptor, response interceptor, and `ValidationPipe`.
- Added `GET /api/v1/health`.
- Preserved `GET /` and `GET /api/v1`.
- Updated e2e tests to use the shared bootstrap registration path.

## Files Changed

- `src/app-bootstrap.ts`
- `src/app.module.ts`
- `src/main.ts`
- `src/common/common.module.ts`
- `src/common/filters/global-exception.filter.ts`
- `src/common/interceptors/request-logging.interceptor.ts`
- `src/common/interceptors/request-logging.interceptor.spec.ts`
- `src/common/interceptors/response.interceptor.ts`
- `src/common/logging/app-log-event.ts`
- `src/common/logging/app-logger.service.ts`
- `src/common/logging/logging.module.ts`
- `src/common/responses/response.constants.ts`
- `src/common/responses/response.types.ts`
- `src/config/app-config.module.ts`
- `src/config/env.constants.ts`
- `src/config/env-reader.ts`
- `src/database/database.config.ts`
- `src/database/database.config.spec.ts`
- `src/database/database.module.ts`
- `src/global-exception.filter.ts`
- `src/response.constants.ts`
- `src/response.interceptor.ts`
- `src/v1/v1.module.ts`
- `src/v1/health/health.controller.ts`
- `src/v1/health/health.controller.spec.ts`
- `src/v1/health/health.module.ts`
- `src/v1/health/health.service.ts`
- `src/v1/health/health.service.spec.ts`
- `test/app.e2e-spec.ts`
- `package.json`
- `package-lock.json`

## Dependency Note

The global Nest `ValidationPipe` requires `class-validator` and `class-transformer`. Verification initially failed because those packages were missing. The user then installed:

```bash
npm install class-validator class-transformer
```

After those dependencies were present, validation bootstrap and e2e verification passed.

## Commands Run

```bash
npm ls class-validator class-transformer
npm run test
npm run build
npm run test:e2e
npm run lint
npm run test
npm run build
npm run test:e2e
```

## Verification Results

- `npm run test`: passed.
- `npm run build`: passed.
- `npm run lint`: passed.
- `npm run test:e2e`: passed.

Notes:

- The first `npm run test:e2e` attempt after dependency installation failed inside the sandbox with `listen EPERM 0.0.0.0` because Supertest needed to bind a local HTTP server.
- The e2e suite passed when rerun with approved elevated local socket permission.

## Known Blockers

- None remaining.

## Important Implementation Notes

- No database entities were added.
- No migrations were added.
- Log persistence and event bus behavior were intentionally left for a later spec.
- Compatibility exports were kept at the original root-level response/filter files to reduce import churn.

---

# QA Review Report

Status: completed.

Reviewed on: 2026-05-20.

## Feature Specification Reference

Reference:

- spec document path: `docs/ai/specs/implemented/base-product-foundation.md`
- related docs: `AGENTS.md`, `docs/ai/specs/implemented/api-v1-routing.md`, `docs/ai/specs/product/PRD.md`
- related APIs:
  - `GET /`
  - `GET /api/v1`
  - `GET /api/v1/health`

## Business Context Understanding

Quplex is an AI-first quality management SaaS for clinics and other regulated SMEs. This foundation feature is intentionally cross-cutting: it prepares the backend so later product modules can share consistent environment configuration, database configuration, response envelopes, error handling, request logging, validation, and API versioning.

The business value is not a direct end-user workflow yet. The value is implementation safety: future auth, tenant, forms, SOP, audit, training, and AI-agent features should not invent their own structure or runtime behavior.

## Feature Understanding

The implementation introduces:

- shared common infrastructure under `src/common`
- centralized config module under `src/config`
- TypeORM database module under `src/database`
- reusable logging abstraction using Nest `Logger`
- global request logging interceptor
- global exception filter
- global response interceptor
- global `ValidationPipe`
- `GET /api/v1/health`
- compatibility exports from the old root-level response/filter files

No product entities, migrations, auth behavior, tenant behavior, persistent logs, or event bus behavior were added, which matches the spec's non-goals.

## User Personas

1. Backend implementation agent
   - Goal: add future feature modules in predictable folders.
   - Risk pattern: may import old response/filter paths or create duplicate patterns if common modules are unclear.

2. Frontend/API consumer
   - Goal: call stable `/api/v1` routes and parse a consistent response envelope.
   - Risk pattern: depends on `AppName`, `Version`, `status`, `error`, `body`, and `message`.

3. Operator or uptime monitor
   - Goal: call `GET /api/v1/health` to confirm the process is running.
   - Risk pattern: health endpoint must avoid secrets and must remain lightweight.

4. Future platform engineer
   - Goal: extend logging into persisted logs or an event bus.
   - Risk pattern: needs a provider abstraction that avoids feature-by-feature rewrites.

## Generated Test Data

Environment values:

```txt
DB_URL=postgresql://quplex_test_user:quplex_test_password@localhost:5432/quplex_test
NODE_ENV=test
PORT=3000
```

HTTP requests:

```txt
GET /
GET /api/v1
GET /api/v1/health
GET /api/v1/does-not-exist
```

Sensitive request metadata for logging checks:

```txt
Authorization: Bearer secret
Cookie: session=secret
User-Agent: QuplexTest/1.0
X-Request-Id: request-1
body.password=secret
```

## Test Strategy

Executed:

- Unit tests with `npm run test`.
- TypeScript build with `npm run build`.
- Lint with `npm run lint`.
- HTTP e2e tests with `npm run test:e2e`.

Execution notes:

- E2E tests require local HTTP socket binding through Supertest, so they were run with approved elevated local socket permission.
- No live PostgreSQL integration test was executed. Database behavior was verified through TypeORM options unit tests, not a real connection.
- No browser E2E tests were required or executed.

Recommended ongoing strategy:

- Keep unit tests for database option generation, health service/controller, request logging, response envelope, and exception filter.
- Add a focused integration test for global validation using a test-only DTO route once DTO routes exist or a test-only module is introduced.
- Add a true AppModule startup test with a test database or mocked TypeORM connection when CI infrastructure can support it.
- Add request logging e2e coverage with a mocked logger provider so matched routes and 404 behavior are both observable in tests.

## English Test Cases

1. Root route remains compatible.
   - Request: `GET /`
   - Expected: HTTP 200 with standard success envelope and `"Hello World!"` body.
   - Result: covered by e2e test and passed.

2. V1 route remains compatible.
   - Request: `GET /api/v1`
   - Expected: HTTP 200 with standard success envelope and `body.version = 'v1'`.
   - Result: covered by e2e test and passed.

3. Health endpoint is available and safe.
   - Request: `GET /api/v1/health`
   - Expected: HTTP 200, `body.status = 'ok'`, valid timestamp, no DB URL exposure.
   - Result: covered by e2e and unit tests and passed.

4. Unknown v1 route returns envelope 404.
   - Request: `GET /api/v1/does-not-exist`
   - Expected: HTTP 404 with standard error envelope.
   - Result: covered by e2e test and passed.

5. Missing `DB_URL` fails clearly.
   - Action: create database options without `DB_URL`.
   - Expected: clear `DB_URL is required to connect to the database.` error.
   - Result: covered by unit test and passed.

6. Database config remains production-safe.
   - Action: create database options with `DB_URL`.
   - Expected: PostgreSQL, `autoLoadEntities: true`, `synchronize: false`.
   - Result: covered by unit test and passed.

7. Request logging avoids secrets.
   - Action: log a request with auth/cookie/password test data.
   - Expected: log metadata excludes secrets and raw body.
   - Result: covered by unit test and passed.

8. Validation rejects extra DTO fields.
   - Action: send extra field to DTO-backed route.
   - Expected: HTTP 400 standard error envelope.
   - Result: not directly covered because no DTO-backed route exists yet.

## Code Review

Overall architecture is consistent with the spec. `AppModule` cleanly imports `AppConfigModule`, `CommonModule`, `DatabaseModule`, and `V1Module`. The old root-level `response.constants.ts`, `response.interceptor.ts`, and `global-exception.filter.ts` now re-export the common implementations, which reduces migration risk for existing imports.

The config/database split is simple and appropriate. `createTypeOrmOptions` preserves PostgreSQL, `autoLoadEntities: true`, and `synchronize: false`. The fail-fast `DB_URL` behavior is unit tested.

The logging abstraction is intentionally lightweight and easy to replace later. It uses Nest `Logger` internally and exposes application-level methods plus a generic `write` method. This is a reasonable base for future persistent logs or event-bus publishing.

The health endpoint is thin, safe, and does not perform fragile database checks. That matches the spec's process-health intent.

The main architectural concern is request logging placement. `RequestLoggingInterceptor` is registered as a global interceptor in `registerAppGlobals`. Nest interceptors generally run around matched route handlers. Unmatched routes handled by Nest's route resolution layer may not pass through this interceptor, so the spec requirement that unknown routes or all failed requests are logged is not fully guaranteed by the current design.

## Backward Compatibility Review

Preserved:

- `GET /`
- `GET /api/v1`
- success envelope fields
- error envelope fields
- response constants
- v1 module structure
- old import paths through compatibility exports

Added:

- `GET /api/v1/health`
- `class-validator` and `class-transformer` dependencies required by global `ValidationPipe`

Potential breaking changes:

- Global `ValidationPipe` with `whitelist`, `forbidNonWhitelisted`, and `transform` is production-safe but can reject extra fields on future DTO-backed routes. This is intended by the spec, but future endpoint specs must account for it.
- Existing tests avoid real `AppModule` database initialization. Real app startup still requires a reachable `DB_URL`.

## Edge Case Review

Covered:

- Missing `DB_URL`.
- Unknown route response envelope.
- Health endpoint does not expose DB URL.
- Request logging excludes obvious secret-bearing request data because it only logs selected metadata.
- Interceptor logs successful and thrown matched-route flows in unit tests.

Not fully covered:

- Request logging for unmatched 404 routes.
- Validation error envelope through an actual DTO-backed HTTP route.
- Unexpected 500 error response body through a controlled HTTP route.
- Real database connection failure behavior for invalid `DB_URL`.

## Scalability Review

The implementation has low runtime overhead:

- Health endpoint has no database query.
- Request logging records a small metadata object.
- Response/error envelopes are simple object transforms.
- No expensive loops, large in-memory datasets, N+1 queries, or transactions were introduced.

Future scalability watch points:

- If logs are persisted tomorrow, request logging should become non-blocking or queue/event backed before high traffic.
- The current logger serializes metadata synchronously with `JSON.stringify`; this is fine for small metadata but should remain constrained.
- Health checks should stay lightweight unless a separate readiness endpoint is introduced.

## Production Risk Review

Production risk is low for the implemented foundation, with two non-blocking concerns:

- Observability gap: 404 requests may not be logged by an interceptor-only approach.
- Test gap: global validation behavior is registered but not proven through a DTO-backed HTTP route.

No data migration risk exists because no entities or migrations were added. No tenant data risk exists because no auth, users, organizations, or tenant-scoped records were introduced.

## Findings Summary

Critical:

- None.

High:

- None.

Medium:

- Request logging may not cover unmatched 404 routes because it is implemented as a global interceptor rather than middleware. Evidence: `registerAppGlobals` registers `RequestLoggingInterceptor` through `app.useGlobalInterceptors` in `src/app-bootstrap.ts`, and the interceptor logs inside `next.handle().pipe(finalize(...))` in `src/common/interceptors/request-logging.interceptor.ts`.

Low:

- Global validation behavior is registered but not directly tested through a DTO-backed HTTP route. The implementation sets the correct `ValidationPipe` options, but current e2e tests only cover routes without DTO validation.
- Internal 500 envelope behavior is reviewed statically but not covered by a controlled HTTP e2e route.

Suggestions:

- Consider renaming the current health endpoint to "liveness" later if a DB-backed readiness check is added.
- Add a small `src/common/pipes` placeholder or README only if future agents need the folder to avoid inventing pipe locations.

## Recommended Fixes

1. Convert request logging from a global interceptor to middleware if the product requires every HTTP request, including unmatched 404s, to be logged.
   - Priority: Medium.
   - Rationale: Middleware runs before route matching and better satisfies "all requests" observability.

2. Add a test-only DTO route or first real DTO-backed feature test to prove global validation returns the standard error envelope.
   - Priority: Low.
   - Rationale: The global pipe is registered, but current routes do not exercise validation.

3. Add a controlled e2e error route in test-only setup to verify unexpected 500 responses are enveloped and do not leak stack traces.
   - Priority: Low.
   - Rationale: The filter is clear, but HTTP-level regression coverage would improve confidence.

4. When log persistence is implemented, keep request logging non-blocking.
   - Priority: Suggestion.
   - Rationale: Persistent logging should not increase request latency or couple API success to log storage availability.

## QA Final Verdict

PASS WITH CONCERNS.

The implementation satisfies the core foundation goals and preserves the required public contracts. Build, lint, unit tests, and e2e tests pass. The remaining concerns are not release blockers for this foundation, but they should be handled before relying on request logs for full production observability or before treating validation behavior as fully regression-covered.

## QA Self-Assessment Checklist

- [x] Business context is fully understood
- [x] Feature behavior is fully understood
- [x] User workflows are understood
- [x] Edge cases were reviewed
- [x] Backward compatibility was reviewed
- [x] Scalability was reviewed
- [x] Production risks were reviewed
- [x] Code quality was reviewed
- [x] Architecture quality was reviewed
- [x] Future extensibility was reviewed
- [x] Regression risks were reviewed
- [x] Findings are actionable
- [x] Review avoids shallow assumptions
- [x] Test strategy is sufficient
- [x] Test cases are realistic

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
docs/ai/specs/qa_changes_implemented/base-product-foundation.md
```

If QA is approved with no code changes, record that decision here.

---

# Current System Summary

Status: pending implementation.

---

# Final Verification Report

Status: pending implementation.

---

# Change History

- 2026-05-20: Created proposed TDD implementation spec for base product foundation.
