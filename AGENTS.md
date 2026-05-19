# Agent Operating Instructions

This repository is `quplex__backend_v1`, a NestJS 11 / TypeScript backend for Quplex by Hilbert Labs.

Use this file as the root router for AI-assisted work. Detailed agent prompts, guidelines, templates, and generated artifacts live under `docs/ai/`.

## AI Workspace

Start here:

- AI workspace overview: `docs/ai/README.md`
- Spec writer agent: `docs/ai/agents/spec_writer_agent.md`
- QA agent: `docs/ai/agents/qa_agent.md`
- Code reviewer agent: `docs/ai/agents/code_reviewer.md`
- Security agent: `docs/ai/agents/security_agent.md`
- Automated testing agent: `docs/ai/agents/automated_testing_agent.md`
- Guidelines: `docs/ai/guidelines/`
- Templates: `docs/ai/templates/`

Generated outputs:

- Proposed specs: `docs/ai/specs/proposed/`
- Approved specs: `docs/ai/specs/approved/`
- Implemented specs: `docs/ai/specs/implemented/`
- QA-reviewed specs: `docs/ai/specs/qa_review_done/`
- QA-change-complete specs: `docs/ai/specs/qa_changes_implemented/`
- Archived specs: `docs/ai/specs/archived/`
- Code reviews: `docs/ai/code_reviews/`
- Test cases: `docs/ai/test_cases/`
- Security reviews: `docs/ai/security_review/`
- Threat models: `docs/ai/threat_models/`
- Release reviews: `docs/ai/release_review/`

## Project Context

- Runtime/framework: Node.js, NestJS, TypeScript.
- Database layer: TypeORM with PostgreSQL.
- Configuration: `@nestjs/config`; database connection requires `DB_URL`.
- App bootstrap: `src/main.ts`.
- Global success envelope: `src/response.interceptor.ts`.
- Global error envelope: `src/global-exception.filter.ts`.
- Response constants: `src/response.constants.ts`.
- Response envelope fields: `AppName`, `Version`, `status`, `error`, `body`, `message`.
- Product API routes should live under `/api/v1`.
- `GET /` should remain available for basic service/root behavior.
- `GET /api/v1` should remain available as the version 1 API root.

## Standard Commands

Use the scripts in `package.json`:

```bash
npm run build
npm run lint
npm run test
npm run test:e2e
npm run test:cov
npm run start:dev
```

Notes:

- `npm run lint` uses `--fix` and may edit files.
- Tests or app startup may require `DB_URL`.
- Run `npm run build` after code changes unless the change is documentation-only.
- Run focused tests when possible; broaden to full test suites when shared behavior changes.

## External Package Policy

Do not install external packages automatically.

If a task requires a new npm package:

1. Stop before installing or editing dependency files.
2. Tell the user exactly which package is needed and why.
3. Give the exact command for the user to run manually.
4. Wait for the user to confirm the package is installed.
5. Continue only after confirmation.

Examples:

```bash
npm install bcrypt
npm install jsonwebtoken
npm install -D @types/bcrypt
```

Rules:

- Do not run `npm install`, `npm i`, `pnpm add`, `yarn add`, or equivalent package-install commands yourself.
- Do not add new dependencies to `package.json` or `package-lock.json` before the user confirms installation.
- Do not silently choose a different external package.
- Do not improvise around this rule when a package is genuinely required.
- Distinguish Node.js built-in modules from npm packages. For example, Node's built-in `crypto` module does not require `npm install crypto`.

## Workflow Routing

### When The User Asks For Implementation

Use this workflow when the user asks for a new feature, bugfix, refactor, architecture change, API contract change, schema change, or other production-impacting implementation.

1. Ask: `Would you like me to create a formal AI-agent implementation spec document before proceeding?`
2. If the user says no, proceed with implementation normally. Do not ask the TDD question unless the user separately asks for tests or test planning.
3. If the user says yes, immediately ask: `Do you want a TDD approach for this spec?`
4. If the user says yes to TDD, follow the spec workflow and include the automated test plan in the same spec file.
5. If the user says no to TDD, follow the spec workflow without the full automated test plan.
6. Do not implement code while writing the spec unless the user explicitly asks to continue after the spec.

### When The User Asks For A Spec

Use this workflow when the user asks for a spec, PRD, technical plan, implementation document, requirements document, architecture document, or asks to plan a feature before implementation.

1. Read `docs/ai/agents/spec_writer_agent.md`.
2. Read `docs/ai/guidelines/spec_creation_guideline.md`.
3. Use `docs/ai/templates/implementation_spec_template.md`.
4. Ask whether the user wants a TDD approach unless they already answered that question for this request.
5. If TDD is yes, read `docs/ai/agents/automated_testing_agent.md` and `docs/ai/guidelines/automated_testing_guideline.md`, inspect relevant code, ask layman-friendly practical test questions, and include the automated test plan inside the same spec file.
6. If TDD is no, create the spec without the full automated test plan.
7. If critical context is missing, stop and ask clarification questions.
8. Write the spec to `docs/ai/specs/proposed/<feature_name>.md` unless the user requests a different lifecycle folder.
9. Do not implement code while creating the spec unless the user explicitly asks to continue after the spec.

### Spec Lifecycle Automation

Agents should manage spec lifecycle folders automatically when the user's intent is clear.

Lifecycle folders:

- Draft/new specs: `docs/ai/specs/proposed/`
- Approved specs: `docs/ai/specs/approved/`
- Completed specs: `docs/ai/specs/implemented/`
- QA-reviewed specs: `docs/ai/specs/qa_review_done/`
- Specs with QA-requested changes implemented: `docs/ai/specs/qa_changes_implemented/`
- Cancelled, obsolete, or superseded specs: `docs/ai/specs/archived/`

Rules:

1. When creating a new spec, write it to `docs/ai/specs/proposed/<feature_name>.md`.
2. When the user says a spec is approved, accepted, confirmed, ready to build, or says to proceed with implementation from a proposed spec, move that spec from `proposed/` to `approved/` before implementation.
3. When implementation for a spec is complete and relevant verification has passed or any verification blockers are documented, append an `Implementation Report` section to the same spec file and move it from `approved/` to `implemented/`.
4. When the user asks for QA on an implemented feature, do not create a standalone QA report file. Read the spec from `implemented/`, perform QA, append a `QA Review Report` section underneath the existing spec content, and move the same file to `qa_review_done/`.
5. When the user asks to implement selected QA findings, perform the requested work, append `QA Changes Implemented` and `Current System Summary` sections underneath the existing spec content, and move the same file from `qa_review_done/` to `qa_changes_implemented/`.
6. When the user approves a QA-reviewed feature with no further changes, append a `QA Approval / Final Status` section and move the same file from `qa_review_done/` to `qa_changes_implemented/`.
7. When the user cancels a spec, replaces it with another spec, says it is obsolete, or asks to archive it, move it to `archived/`.
8. If moving a spec would overwrite an existing file in the destination folder, do not overwrite silently. Ask the user whether to replace, rename, or archive the older file.
9. If the correct source spec is ambiguous, ask the user which spec to move.
10. When moving a spec, preserve the filename unless the user asks for a rename.
11. After moving a spec, mention the old path and new path in the response.

Spec files are living history documents. Keep the original spec content intact and append later lifecycle sections underneath it so readers can scroll through the whole feature story in one file.

Every spec should have or gain a `Table Of Contents` section that includes the original spec sections and later lifecycle sections, such as:

- Implementation Report
- QA Review Report
- QA Changes Implemented
- Current System Summary
- Final Verification Report
- Change History

Examples:

- User says: "Approved, implement it."
  - Move `docs/ai/specs/proposed/<feature>.md` to `docs/ai/specs/approved/<feature>.md`, then implement. After verification, append an implementation report and move it to `implemented/`.
- User says: "Do QA on auth."
  - Read `docs/ai/specs/implemented/auth.md`, append the QA report inside that same file, and move it to `docs/ai/specs/qa_review_done/auth.md`.
- User says: "Fix QA findings 1, 2, and 4."
  - Implement those fixes, append the QA changes summary and current system summary inside the same file, and move it to `docs/ai/specs/qa_changes_implemented/auth.md`.
- User says: "QA approved, no changes."
  - Append final QA approval status inside the same file and move it to `docs/ai/specs/qa_changes_implemented/<feature>.md`.
- User says: "Cancel this spec."
  - Move the spec to `docs/ai/specs/archived/<feature>.md`.

### When The User Asks For QA Review

Use this workflow when the user asks to perform QA, review implementation, review a feature, analyze implementation, or review against a specification.

1. Read `docs/ai/agents/qa_agent.md`.
2. Read `docs/ai/guidelines/qa_review_guideline.md`.
3. Use `docs/ai/templates/qa_review_template.md` as the section structure for the report.
4. Locate and read the referenced spec. Prefer `docs/ai/specs/implemented/<feature_name>.md` unless the user points elsewhere.
5. Read relevant implementation files, tests, contracts, DTOs, entities, modules, and shared infrastructure.
6. If critical context is missing, stop and ask clarification questions.
7. Append the QA review report underneath the existing spec content in the same spec file.
8. Move the same spec file to `docs/ai/specs/qa_review_done/<feature_name>.md`.
9. Only after the spec file contains the QA report and has been moved, summarize conclusions in chat.

### When The User Asks For Code Review

Use this workflow when the user says `perform code review on a feature <spec file>`, asks for code review against a spec, or asks to review code quality, scalability, reusability, SOLID principles, best practices, naming conventions, architecture, maintainability, or implementation structure.

This is separate from QA review. Do not move the spec file as part of code review.

1. Read `docs/ai/agents/code_reviewer.md`.
2. Read `docs/ai/guidelines/code_review_guideline.md`.
3. Use `docs/ai/templates/code_review_template.md` as the section structure for the report.
4. Locate and read the exact referenced spec file.
5. Read relevant implementation files, tests, contracts, DTOs, entities, modules, services, controllers, guards, filters, interceptors, and shared infrastructure.
6. If critical context is missing, stop and ask clarification questions.
7. Run static checks or focused tests when useful and practical. Prefer `npm run build` after meaningful code inspection if compile safety matters.
8. Write the code review report to `docs/ai/code_reviews/<feature_name>.md` unless the user asks for a different output path.
9. Only after the code review report exists, summarize the verdict and highest-priority findings in chat.

### When The User Asks For Test Cases

Use this workflow when the user asks to build tests, write test cases, create test scenarios, create layman/English test cases, generate test data, or plan unit/integration/functional testing.

This is separate from QA review and does not include E2E tests.

1. Read `docs/ai/agents/automated_testing_agent.md`.
2. Read `docs/ai/guidelines/automated_testing_guideline.md`.
3. Use `docs/ai/templates/test_cases_template.md`.
4. If the user has not provided an exact spec path, ask which feature they want and ask them to point to the correct spec in `docs/ai/specs/`.
5. If the user named a feature but not a source document, still ask for the intended spec path before generating final test cases.
6. Read `docs/ai/specs/product/PRD.md` if it exists.
7. Read `docs/ai/specs/product/PRD.agent-summary.md` if it exists.
8. Read the referenced feature spec.
9. Inspect relevant code, routes, controllers, services, DTOs, entities, tests, and API contracts before generating final tests.
10. Ask practical layman-friendly questions before finalizing test cases. Prefer yes/no, single-word, or short-answer questions. Ask as many useful questions as needed, but scale the number to feature complexity.
11. When real data would improve test quality, optionally provide copy-paste SQL for pgAdmin and ask the user to paste sanitized results.
12. By default, append automated test planning into the relevant spec file when one exists. Create `docs/ai/test_cases/<feature_name>.md` only when the user asks for a separate test-case document or no spec file exists.
13. Do not include browser E2E tests. E2E testing belongs to a future separate agent.

### When The User Asks For Security Review

Use this workflow when the user asks for security review, vulnerability review, auth review, threat model, dependency risk review, data exposure review, or production security assessment.

1. Read `docs/ai/agents/security_agent.md`.
2. Read `docs/ai/guidelines/security_review_guideline.md`.
3. Use `docs/ai/templates/security_review_template.md`.
4. Read relevant auth, validation, database, request handling, error handling, config, and dependency code.
5. If critical context is missing, stop and ask clarification questions.
6. Write the security review to `docs/ai/security_review/<feature_name>.md`.
7. Write a threat model to `docs/ai/threat_models/<feature_name>.md` when the request asks for threat modeling or the feature handles sensitive data, auth, payments, tenant boundaries, or external integrations.

## Development Rules

- Follow existing NestJS module/service/controller patterns.
- Keep DTOs, entities, services, controllers, filters, interceptors, guards, and providers separated by responsibility.
- Do not put business logic in controllers; controllers should validate, route, and delegate.
- Prefer dependency injection over direct construction of services or infrastructure clients.
- Preserve the existing response envelope unless the user explicitly asks to change the API contract.
- Put new product API routes under `/api/v1` unless the user explicitly asks for a different versioning strategy.
- Preserve `GET /` for basic service/root behavior.
- Preserve `GET /api/v1` as the version 1 API root.
- Preserve route paths, request shapes, response shapes, status codes, and error semantics unless a breaking change is explicitly approved.
- Keep TypeORM configuration production-safe. Do not enable `synchronize: true` for production-facing work.
- Read configuration through `ConfigService` inside feature code where practical.
- Do not introduce new libraries when NestJS or TypeScript already provide a reasonable path.
- Do not install external packages automatically. Give the user the exact install command and wait for confirmation.
- Keep edits scoped to the requested feature, bugfix, review, or document.

## API Contract Rules

Before changing public API behavior, check:

- route path and HTTP method
- request body, query, and params
- success status code
- error status code
- response envelope shape
- pagination, filtering, and sorting behavior
- authentication and authorization behavior
- frontend expectations
- event/socket payloads, if applicable
- API version prefix, currently `/api/v1`

For new endpoints:

- place product endpoints under `/api/v1`
- use explicit DTOs for inputs
- validate malformed input and edge cases
- return consistent success and error messages
- add unit tests for service logic where practical
- add e2e tests for user-facing HTTP contracts when the route matters

## Database Rules

- Treat schema changes as production-impacting.
- Do not rely on TypeORM auto-sync for schema changes.
- Document migration path, rollback considerations, and compatibility impact.
- Validate nullable fields, defaults, uniqueness, indexes, and foreign key behavior explicitly.
- Consider existing data when changing entities or constraints.

## Clarification Rule

Ask clarifying questions when missing information would materially affect correctness, API compatibility, data safety, security, authorization, or production behavior.

Do not produce low-confidence specs, QA reviews, security reviews, or implementation changes based on major assumptions.

## Git And Change Hygiene

- Do not revert user changes unless explicitly asked.
- Do not use destructive git commands unless explicitly asked.
- Check the working tree before and after non-trivial edits.
- Avoid unrelated refactors while implementing requested work.
- Keep generated build output and dependency changes out of commits unless intentionally part of the task.
