# API V1 Routing Spec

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
18. [Implementation Report](#implementation-report)
19. [QA Review Report](#qa-review-report)
20. [QA Changes Implemented](#qa-changes-implemented)
21. [Current System Summary](#current-system-summary)
22. [Final Verification Report](#final-verification-report)
23. [Change History](#change-history)

---

# Goal

Implement version 1 API routing for the NestJS backend.

The backend must continue to support the basic root route:

```txt
GET /
```

The backend must also expose a version 1 API root:

```txt
GET /api/v1
```

This creates a stable routing foundation so future product endpoints can be added under `/api/v1/...` while preserving room for `/api/v2` later.

Business outcome:

- Quplex has a clean API versioning convention before larger MVP modules are added.
- Future frontend and agent-generated specs can target `/api/v1` consistently.
- Existing root behavior remains available for basic service checks and compatibility.

---

# Scope

Included:

- Preserve `GET /`.
- Add `GET /api/v1`.
- Add a NestJS v1 module/controller structure.
- Update app module wiring so v1 routes are registered.
- Keep the global response interceptor and global exception filter behavior.
- Update unit tests for root behavior and v1 root behavior.
- Update e2e tests for `GET /` and `GET /api/v1`.

Expected route behavior:

```txt
GET /        -> basic root/service response
GET /api/v1 -> version 1 API root response
```

Recommended files:

```txt
src/app.controller.ts
src/app.service.ts
src/app.module.ts
src/v1/v1.module.ts
src/v1/v1.controller.ts
src/v1/v1.service.ts
src/app.controller.spec.ts
src/v1/v1.controller.spec.ts
test/app.e2e-spec.ts
```

---

# Non Goals

Do not:

- implement auth, users, organizations, forms, SOPs, or other product modules
- add database schema changes
- add migrations
- change the global response envelope
- remove `GET /`
- introduce `/api/v2`
- introduce browser E2E tests
- redesign the whole app structure
- add new dependencies unless absolutely required
- change TypeORM configuration

---

# Existing System Context

Current stack:

- NestJS 11
- TypeScript
- TypeORM
- PostgreSQL
- `@nestjs/config`

Current app bootstrap:

- `src/main.ts` creates `AppModule`.
- `GlobalExceptionFilter` is registered globally.
- `ResponseInterceptor` is registered globally.
- App listens on `process.env.PORT ?? 3000`.

Current root route:

```txt
GET /
```

Current controller behavior:

- `src/app.controller.ts` has `@Controller()` and `@Get()`.
- It returns `AppService.getHello()`.
- `AppService.getHello()` returns `"Hello World!"`.

Current tests:

- `src/app.controller.spec.ts` expects root controller method to return `"Hello World!"`.
- `test/app.e2e-spec.ts` expects `GET /` to return raw `"Hello World!"`.

Important global behavior:

- At runtime, the response interceptor wraps successful controller responses in the standard envelope.
- Unit tests currently call controller methods directly, so they do not see the interceptor envelope.
- E2E tests should account for the runtime response envelope when the app initializes global interceptors.

Product context:

- Quplex is an AI-first QMS SaaS.
- Future modules need stable, versioned API contracts.
- API routes should use `/api/v1` before larger product surface area is added.

---

# Hard Rules

- `GET /` must keep working.
- `GET /api/v1` must work.
- New product API routes must be designed under `/api/v1/...`.
- Do not remove the response envelope fields:
  - `AppName`
  - `Version`
  - `status`
  - `error`
  - `body`
  - `message`
- Do not enable TypeORM `synchronize: true`.
- Do not add database changes.
- Do not change `DB_URL` requirements.
- Do not add unrelated product modules.
- Keep implementation small and modular.

---

# Functional Requirements

1. Root route
   - `GET /` must return a basic service/root response.
   - The direct controller unit behavior may continue returning `"Hello World!"` or may return a small object if tests are updated intentionally.
   - Runtime HTTP behavior must still be wrapped by `ResponseInterceptor`.

2. Version 1 API root
   - Add `GET /api/v1`.
   - It should return a simple v1 identity payload, for example:

```ts
{
  version: 'v1',
  message: 'Quplex API v1'
}
```

   - Runtime HTTP behavior must be wrapped by `ResponseInterceptor`.

3. Module structure
   - Add a dedicated v1 module.
   - Register the v1 module in `AppModule`.
   - Keep root app controller separate from v1 controller.

4. Future routing convention
   - Future v1 feature controllers should be placed under `src/v1/<feature>/` or otherwise clearly registered under `/api/v1/<feature>`.
   - The implementation should make it obvious where future v1 routes belong.

5. Tests
   - Unit test root controller behavior.
   - Unit test v1 controller behavior.
   - E2E test `GET /`.
   - E2E test `GET /api/v1`.
   - E2E tests must account for the global response envelope if global interceptors are initialized in the test app.

---

# Edge Cases

- `GET /api/v1` must not shadow or break `GET /`.
- `GET /api/v1/unknown` should remain a normal Nest 404.
- `GET /api` is not required unless explicitly added later.
- Trailing slash behavior should follow Nest/Express defaults; no custom trailing-slash logic is required.
- Response envelope must remain stable for both success and error responses.
- Tests should not require a live database unless current `AppModule` database setup already requires it.
- If E2E app initialization fails because `DB_URL` is missing, document that verification requires `DB_URL` or consider a test-module strategy separately.

---

# Acceptance Criteria

- `GET /` works.
- `GET /api/v1` works.
- `AppModule` registers the v1 route structure.
- `src/v1/v1.module.ts` exists.
- `src/v1/v1.controller.ts` exists.
- `src/v1/v1.service.ts` exists if service logic is used.
- Unit tests cover root controller behavior.
- Unit tests cover v1 controller behavior.
- E2E tests cover `GET /`.
- E2E tests cover `GET /api/v1`.
- No database schema changes are introduced.
- No response envelope fields are removed.
- `npm run build` passes.
- `npm run test` passes.
- `npm run test:e2e` passes or any environment blocker is documented clearly.

---

# English Test Cases

1. Root route should still respond.
   - Request: `GET /`
   - Expected: HTTP 200.
   - Expected runtime envelope: `error` is `false`, `status` is `200`, and standard envelope fields exist.

2. Version 1 root should respond.
   - Request: `GET /api/v1`
   - Expected: HTTP 200.
   - Expected runtime envelope: `error` is `false`, `status` is `200`, and `body.version` is `v1`.

3. Unknown v1 route should return not found.
   - Request: `GET /api/v1/does-not-exist`
   - Expected: HTTP 404.
   - Expected runtime envelope: `error` is `true` and standard envelope fields exist.

4. Root route should not be moved under v1.
   - Request: `GET /`
   - Expected: route still exists after v1 module is added.

5. Versioned root should not replace root.
   - Request: `GET /api/v1`
   - Expected: route exists separately from `GET /`.

6. Future version compatibility.
   - Review controller/module organization.
   - Expected: implementation leaves a clear path for a future `src/v2` or `/api/v2` route group without breaking `/api/v1`.

---

# Contract Preservation Requirements

Preserve:

- `GET /`
- standard response envelope fields:
  - `AppName`
  - `Version`
  - `status`
  - `error`
  - `body`
  - `message`
- global success wrapping through `ResponseInterceptor`
- global error wrapping through `GlobalExceptionFilter`
- existing TypeORM configuration
- existing environment loading behavior

Add:

- `GET /api/v1`

Do not require frontend changes for existing root behavior.

---

# Technical Constraints

- Use NestJS controllers/modules/services.
- Use TypeScript.
- Do not add dependencies.
- Keep controller prefixes explicit and easy to inspect.
- Preferred v1 controller prefix:

```ts
@Controller('api/v1')
```

- Avoid `app.setGlobalPrefix('api/v1')` for this change unless `GET /` is explicitly excluded and tested.
- Keep test changes focused.
- Do not introduce migrations.

---

# Implementation Notes

Recommended implementation:

1. Keep `AppController` for `GET /`.
2. Keep `AppService` for root service behavior, or minimally adjust naming if useful.
3. Add `src/v1/v1.service.ts` with a method such as `getRoot()`.
4. Add `src/v1/v1.controller.ts`:

```ts
@Controller('api/v1')
export class V1Controller {
  @Get()
  getRoot() {
    return this.v1Service.getRoot();
  }
}
```

5. Add `src/v1/v1.module.ts` and register controller/service there.
6. Import `V1Module` into `AppModule`.
7. Add `src/v1/v1.controller.spec.ts`.
8. Update `test/app.e2e-spec.ts` to test both routes.

Test caution:

- The current e2e test creates the Nest app directly from `AppModule` but does not register `ResponseInterceptor` and `GlobalExceptionFilter` as `main.ts` does.
- To test runtime envelope behavior, e2e setup should register the same global filter/interceptor or those should be registered through Nest providers.
- For this change, tests should either:
  - keep direct controller expectations for unit tests, and
  - explicitly initialize e2e app with the same global filter/interceptor, or
  - document why e2e is testing unwrapped app behavior.

Preferred: initialize e2e with the same global filter and interceptor so tests reflect runtime behavior.

---

# Risks

- E2E tests may fail locally if `DB_URL` is not available because `AppModule` initializes TypeORM.
- Changing e2e expectations from raw `"Hello World!"` to an envelope may reveal mismatch between test setup and production bootstrap.
- Using a global prefix incorrectly could break `GET /`.
- Placing future controllers outside `/api/v1` would undermine versioning discipline.
- Overbuilding versioning now could create unnecessary architecture before product modules exist.

---

# Rollback Strategy

Rollback is straightforward because this change should not include database changes.

Safe rollback:

1. Remove `V1Module` import from `AppModule`.
2. Remove `src/v1/` files.
3. Revert test additions for `GET /api/v1`.
4. Keep root `GET /` unchanged.

No migration rollback is required.

---

# Sanity Checklist

- [ ] Existing frontend still works
- [ ] Contracts preserved
- [ ] No unrelated files modified
- [ ] Authorization enforced
- [ ] No breaking migrations introduced
- [ ] Tests pass
- [ ] No secrets introduced
- [ ] `GET /` works
- [ ] `GET /api/v1` works
- [ ] Response envelope fields remain stable

---

# Spec Quality Self-Assessment Checklist

- [x] Business context is fully understandable
- [x] Existing system behavior is clearly explained
- [x] Backward compatibility requirements are explicit
- [x] API contracts are protected
- [x] Frontend expectations are protected
- [x] Edge cases are explicitly listed
- [x] Authorization expectations are defined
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

```bash
npm run build
npm run test
npm run test:e2e
```

Optional:

```bash
npm run lint
```

Note: `npm run lint` may edit files because it uses `--fix`.

---

# Implementation Report

Status: implemented.

Implementation summary:

- Added a dedicated v1 module at `src/v1/v1.module.ts`.
- Added `GET /api/v1` through `src/v1/v1.controller.ts`.
- Added v1 root response logic through `src/v1/v1.service.ts`.
- Imported `V1Module` into `AppModule`.
- Preserved `GET /`.
- Preserved the existing global response envelope.
- Added unit coverage for the v1 controller.
- Updated e2e coverage for:
  - `GET /`
  - `GET /api/v1`
  - `GET /api/v1/does-not-exist`

Files changed for implementation:

```txt
src/app.module.ts
src/v1/v1.controller.ts
src/v1/v1.module.ts
src/v1/v1.service.ts
src/v1/v1.controller.spec.ts
test/app.e2e-spec.ts
```

Verification performed:

```bash
npm run build
npm run test
npm run test:e2e
```

Verification result:

- `npm run build` passed.
- `npm run test` passed.
- `npm run test:e2e` passed.

Implementation notes:

- The e2e test module directly registers `AppController`, `AppService`, and `V1Module` instead of importing full `AppModule`, so route/envelope behavior can be tested without requiring a live `DB_URL`.
- The e2e app explicitly registers `GlobalExceptionFilter` and `ResponseInterceptor` so HTTP test expectations match runtime envelope behavior.
- The `/api/v1` response body contains `{ version: 'v1', message: 'Quplex API v1' }`.
- Because the current `ResponseInterceptor` promotes object-level `message` to the envelope message, the runtime envelope `message` for `GET /api/v1` is `Quplex API v1`.

---

# QA Review Report

Status: not requested yet.

When QA is requested, append the full QA review under this section and move this same spec file from:

```txt
docs/ai/specs/implemented/api-v1-routing.md
```

to:

```txt
docs/ai/specs/qa_review_done/api-v1-routing.md
```

Do not create a separate QA report file.

---

# QA Changes Implemented

Status: not applicable yet.

When QA findings are selected for implementation, append the selected findings, changes made, verification performed, and remaining risks under this section. Then move this same spec file from:

```txt
docs/ai/specs/qa_review_done/api-v1-routing.md
```

to:

```txt
docs/ai/specs/qa_changes_implemented/api-v1-routing.md
```

If QA is approved with no code changes, record that decision here.

---

# Current System Summary

Current state after implementation:

- `GET /` remains available for basic root/service behavior.
- `GET /api/v1` is available as the version 1 API root.
- Future product API routes should be added under `/api/v1/...`.
- The response envelope remains:
  - `AppName`
  - `Version`
  - `status`
  - `error`
  - `body`
  - `message`
- No database schema changes were introduced.
- No new dependencies were introduced.

---

# Final Verification Report

Latest verification:

```bash
npm run build
npm run test
npm run test:e2e
```

Result:

- Build passed.
- Unit tests passed.
- E2E tests passed.

Residual risk:

- Full `AppModule` e2e bootstrap still depends on `DB_URL` because TypeORM is initialized by the application module. The route-focused e2e test avoids that dependency by composing only the controllers/modules needed for HTTP route verification.

---

# Change History

- Created as proposed spec at `docs/ai/specs/proposed/api-v1-routing.md`.
- Approved for implementation and moved to `docs/ai/specs/approved/api-v1-routing.md`.
- Implemented and moved to `docs/ai/specs/implemented/api-v1-routing.md`.
- Added single-file lifecycle sections for implementation, future QA review, future QA changes, current system summary, final verification, and change history.
