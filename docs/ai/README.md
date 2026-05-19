# AI Agents Workspace

This directory contains the operating system for AI-assisted development in this repo.

In simple terms:

- `AGENTS.md` is the front desk. It tells an AI agent where to go.
- `docs/ai/agents/` contains role instructions. Each file tells one kind of agent how to think and work.
- `docs/ai/guidelines/` contains reusable process rules. These are the standards every agent should follow.
- `docs/ai/templates/` contains output formats. Agents copy these structures when creating specs and reviews.
- `docs/ai/specs/`, `docs/ai/code_reviews/`, `docs/ai/test_cases/`, and `docs/ai/security_review/` contain generated work.

## Directory Map

```txt
docs/ai/
├── README.md
├── agents/
│   ├── qa_agent.md
│   ├── spec_writer_agent.md
│   ├── automated_testing_agent.md
│   ├── code_reviewer.md
│   └── security_agent.md
├── guidelines/
│   ├── automated_testing_guideline.md
│   ├── code_review_guideline.md
│   ├── qa_review_guideline.md
│   ├── spec_creation_guideline.md
│   ├── security_review_guideline.md
│   ├── api_contract_guideline.md
│   ├── database_change_guideline.md
│   └── production_readiness_guideline.md
├── templates/
│   ├── qa_review_template.md
│   ├── code_review_template.md
│   ├── implementation_spec_template.md
│   ├── test_cases_template.md
│   └── security_review_template.md
├── specs/
│   ├── product/
│   ├── proposed/
│   ├── approved/
│   ├── implemented/
│   ├── qa_review_done/
│   ├── qa_changes_implemented/
│   └── archived/
├── test_cases/
├── code_reviews/
├── security_review/
├── threat_models/
└── release_review/
```

## What Goes Where

Use this section when deciding where to put a document.

### `docs/ai/README.md`

Human-friendly guide for the AI workflow.

Put high-level usage instructions here:

- how this AI documentation system works
- how to ask for specs
- how to ask for QA reviews
- how to ask for security reviews
- how to add a new agent
- how to extend a process

Do not put detailed agent prompts or generated feature documents here.

### `docs/ai/agents/`

Specialized agent role instructions.

Put files here when you want a reusable AI role, such as:

- QA agent
- spec writer agent
- automated testing agent
- code reviewer agent
- security agent
- migration review agent
- release readiness agent
- architecture review agent

These files define how an agent thinks, what it must read, what it must produce, and when it must ask clarification questions.

Example:

```txt
docs/ai/agents/qa_agent.md
```

### `docs/ai/guidelines/`

Reusable process rules and standards.

Put files here when the rule applies across many tasks or agents.

Examples:

- QA review standards
- automated testing standards
- spec creation standards
- API contract rules
- database migration rules
- security review rules
- production readiness rules

Guidelines answer: "What process should the agent follow?"

Example:

```txt
docs/ai/guidelines/api_contract_guideline.md
```

### `docs/ai/templates/`

Output document formats.

Put files here when agents should follow a repeatable document structure.

Examples:

- implementation spec template
- QA review template
- test cases template
- security review template
- release checklist template
- threat model template

Templates answer: "What should the generated document look like?"

Example:

```txt
docs/ai/templates/qa_review_template.md
```

### `docs/ai/specs/`

Product and feature planning documents.

Put PRDs, implementation specs, requirements documents, architecture plans, and technical plans here.

Use `docs/ai/specs/product/` for whole-product documents:

```txt
docs/ai/specs/product/PRD.md
docs/ai/specs/product/PRD.agent-summary.md
```

Use lifecycle folders for feature or project specs:

```txt
docs/ai/specs/proposed/
docs/ai/specs/approved/
docs/ai/specs/implemented/
docs/ai/specs/qa_review_done/
docs/ai/specs/qa_changes_implemented/
docs/ai/specs/archived/
```

Lifecycle meaning:

- `proposed/`: draft specs not approved yet
- `approved/`: specs approved for implementation
- `implemented/`: specs whose implementation is complete
- `qa_review_done/`: specs with the QA report appended to the same file
- `qa_changes_implemented/`: specs whose selected QA fixes or final QA approval are complete
- `archived/`: obsolete or superseded specs

Agents should move specs between these folders automatically when your intent is clear.

Examples:

- If you say `approved, implement it`, the agent should move the spec from `proposed/` to `approved/` before coding.
- If implementation is complete and verification is done or blockers are documented, the agent should move the spec from `approved/` to `implemented/`.
- If you say `do QA on this`, the agent should append the QA report to the same spec file and move it from `implemented/` to `qa_review_done/`.
- If you ask the agent to fix selected QA findings, the agent should append the QA changes summary to the same spec file and move it from `qa_review_done/` to `qa_changes_implemented/`.
- If you approve a QA-reviewed feature with no further changes, the agent should append the final QA approval status and move it from `qa_review_done/` to `qa_changes_implemented/`.
- If you cancel, replace, or retire a spec, the agent should move it to `archived/`.

You do not need to manage this manually unless you want to.

If a move would overwrite an existing file, the agent should ask before replacing anything.

For a small feature, use one file:

```txt
docs/ai/specs/proposed/password-reset.md
```

For a large feature, use a folder:

```txt
docs/ai/specs/proposed/password-reset/
├── PRD.md
├── implementation-spec.md
├── api-contract.md
└── qa-plan.md
```

### `docs/ai/code_reviews/`

Generated code review reports for implemented features.

Use this folder when the user asks:

- `perform code review on a feature <spec file>`
- code review against a spec
- implementation quality review
- scalability, reusability, SOLID, best-practices, naming, or maintainability review

Code review reports should be written to:

```txt
docs/ai/code_reviews/<feature_name>.md
```

Code review does not move spec files between lifecycle folders. It is a standalone engineering review report.

### `docs/ai/test_cases/`

Generated pre-development or implementation-ready test case documents.

Put automated testing plans here when the user asks for:

- unit test scenarios
- integration test scenarios
- functional test scenarios
- plain-English test cases
- layman test cases
- test data
- test scenarios before development

This folder does not contain E2E test plans. E2E tests will have a separate agent later.

Examples:

```txt
docs/ai/test_cases/login.md
docs/ai/test_cases/password-reset.md
```

These files should include realistic test data, unit scenarios, integration scenarios, functional scenarios, backward compatibility cases, and edge cases.

### `docs/ai/security_review/`

Generated security review documents.

Put completed security reviews here.

Examples:

```txt
docs/ai/security_review/password-reset.md
docs/ai/security_review/user-authentication.md
```

These files should contain security findings, auth review, authorization review, data exposure review, abuse scenarios, dependency/config review, and final security verdict.

### `docs/ai/threat_models/`

Threat models for high-risk features or systems.

Put threat models here when a feature touches:

- authentication
- authorization
- sensitive data
- tenant boundaries
- payments
- file uploads
- webhooks
- external integrations
- privileged admin actions

Example:

```txt
docs/ai/threat_models/password-reset.md
```

Threat models should describe assets, actors, trust boundaries, abuse cases, mitigations, and residual risk.

### `docs/ai/release_review/`

Release readiness and post-release review documents.

Put documents here when reviewing whether a feature or release is ready for production.

Examples:

```txt
docs/ai/release_review/password-reset-readiness.md
docs/ai/release_review/2026-05-20-release.md
docs/ai/release_review/password-reset-post-release.md
```

These files should cover deploy risk, rollback, migrations, observability, QA/security status, known issues, and go/no-go recommendation.

## How The System Works

The system is intentionally simple.

1. The user asks for a task.
2. The AI reads `AGENTS.md`.
3. `AGENTS.md` routes the AI to the right specialized agent file.
4. The specialized agent reads the relevant guideline and template.
5. The AI generates an artifact in the correct output folder.
6. The AI summarizes the result in chat.

For implementation requests, the first checkpoint is:

```txt
Would you like me to create a formal AI-agent implementation spec document before proceeding?
```

If you answer `no`, the agent proceeds normally.

If you answer `yes`, the next checkpoint is:

```txt
Do you want a TDD approach for this spec?
```

If you answer `yes`, the spec includes automated test planning in the same spec file. If you answer `no`, the agent writes the implementation spec without the full automated test plan.

Example:

```txt
User: Perform QA on password reset.

AI reads:
- AGENTS.md
- docs/ai/agents/qa_agent.md
- docs/ai/guidelines/qa_review_guideline.md
- docs/ai/templates/qa_review_template.md
- the password reset spec
- the implementation files

AI writes:
- appends the QA report to the existing spec file
- moves it to docs/ai/specs/qa_review_done/password-reset.md

AI then summarizes:
- verdict
- critical/high/medium findings
- what was verified
```

## Available Agents

### Spec Writer Agent

Use when creating a formal implementation spec, PRD, technical plan, requirements document, or architecture plan.

Agent file:

```txt
docs/ai/agents/spec_writer_agent.md
```

Generated specs go to:

```txt
docs/ai/specs/proposed/
```

Move specs manually or by request as their lifecycle changes:

```txt
proposed -> approved -> implemented -> qa_review_done -> qa_changes_implemented
```

### QA Agent

Use when reviewing implementation quality against a feature, spec, or expected workflow.

Agent file:

```txt
docs/ai/agents/qa_agent.md
```

Generated QA reviews are appended to:

```txt
the same spec file
```

After QA, the spec moves to:

```txt
docs/ai/specs/qa_review_done/
```

### Automated Testing Agent

Use when creating unit, integration, and functional test scenarios before or alongside implementation.

This is for test design, not QA review.

Agent file:

```txt
docs/ai/agents/automated_testing_agent.md
```

Generated test planning is appended to the relevant spec file by default.

Separate test-case files are created only when requested or when no spec exists:

```txt
docs/ai/test_cases/
```

The automated testing agent should first ask which feature/spec to use if the target is unclear. It should then read the product PRD, read the referenced spec, inspect relevant code independently, ask layman-friendly practical questions, and generate test data plus plain-English test cases.

It does not create E2E tests.

### Security Agent

Use when reviewing security, authentication, authorization, data exposure, dependency risk, input validation, or threat modeling.

Agent file:

```txt
docs/ai/agents/security_agent.md
```

Generated security reviews go to:

```txt
docs/ai/security_review/
```

Threat models go to:

```txt
docs/ai/threat_models/
```

## How To Get A Spec Created

Ask directly:

```txt
Create a spec for password reset.
```

Better:

```txt
Create a production-safe implementation spec for password reset.
Preserve the existing API response envelope.
Include auth, rate limiting, token expiry, rollback, and test cases.
```

The AI should:

1. Read the spec writer agent.
2. Ask whether you want a TDD approach unless you already answered.
3. If TDD is yes, use the automated testing agent/guideline and include the automated test plan inside the same spec file.
4. If TDD is no, write the spec without the full automated test plan.
5. Check whether enough context exists.
6. Ask clarification questions if important behavior is missing.
7. Generate a spec in `docs/ai/specs/proposed/`.
8. Stop before implementation unless told to continue.

## How To Get QA Done

Ask directly:

```txt
Perform QA review for password reset against docs/ai/specs/implemented/password-reset.md.
```

The AI should:

1. Read the QA agent.
2. Read the referenced spec.
3. Read the implementation files.
4. Read related contracts, DTOs, entities, tests, filters, interceptors, and modules.
5. Append the QA report underneath the existing spec content.
6. Move the same spec file to `docs/ai/specs/qa_review_done/password-reset.md`.
7. Summarize the verdict in chat only after the spec file has been updated and moved.

If there is no spec, say so:

```txt
Perform QA review for the current password reset implementation. No spec exists, so infer behavior from code and ask questions if anything is unclear.
```

## How To Get Test Cases Built

Ask directly:

```txt
I want to build tests for login.
```

Or:

```txt
Create plain-English unit, integration, and functional test cases for login.
Use docs/ai/specs/proposed/login.md.
```

The AI should:

1. Read the automated testing agent.
2. Ask which feature/spec to use if you did not provide one.
3. Read `docs/ai/specs/product/PRD.md`.
4. Read `docs/ai/specs/product/PRD.agent-summary.md` if it exists.
5. Read the feature spec you point to.
6. Inspect relevant code and existing tests independently.
7. Ask practical layman-friendly questions before finalizing tests.
8. Optionally provide read-only SQL for pgAdmin when real data would improve the tests.
9. Append test planning into the relevant spec file by default, or generate `docs/ai/test_cases/<feature-name>.md` only when you ask for a separate file or no spec exists.

The output should include:

- test data
- unit test scenarios
- integration test scenarios
- functional test scenarios
- backward compatibility scenarios
- edge cases

It should not include E2E/browser automation tests.

Question style should be easy to answer:

```txt
1. Can inactive users log in? yes/no
2. Should wrong email and wrong password show the same error? yes/no
3. Who uses this first? clinic staff/clinic admin/Quplex admin/all
```

For tiny changes, the agent should ask only focused questions. For complex or risky features, it can ask more questions as long as they are useful and clearly worded.

## How To Get Security Review Done

Ask directly:

```txt
Perform a security review of password reset.
```

For high-risk features, ask for a threat model too:

```txt
Perform a security review and threat model for password reset.
```

The AI should check:

- authentication
- authorization
- token handling
- input validation
- sensitive data exposure
- error messages
- rate limiting
- database access patterns
- dependency and configuration risks
- production deployment risks

## How To Add A New Agent

1. Create a new file in `docs/ai/agents/`.

Example:

```txt
docs/ai/agents/migration_review_agent.md
```

2. Give the agent a clear responsibility.

Example:

```md
# Migration Review Agent

Use this agent when reviewing database migrations, schema changes, rollback safety, data backfills, indexes, constraints, and production migration risk.
```

3. Add or reuse a guideline in `docs/ai/guidelines/`.

Example:

```txt
docs/ai/guidelines/database_change_guideline.md
```

4. Add a template in `docs/ai/templates/` if the agent produces a document.

Example:

```txt
docs/ai/templates/migration_review_template.md
```

5. Update `AGENTS.md` with:

- when to use the agent
- which files to read
- where to write generated output

## How To Add Steps To QA

Edit:

```txt
docs/ai/guidelines/qa_review_guideline.md
```

Use the guideline when you want to change review behavior for all QA work.

Examples:

- Add a new required section for accessibility.
- Add a new check for tenant isolation.
- Add a required check for webhook/event compatibility.
- Add a mandatory review of observability and logs.

If the QA output document should also change, edit:

```txt
docs/ai/templates/qa_review_template.md
```

If the QA agent role itself should change, edit:

```txt
docs/ai/agents/qa_agent.md
```

Rule of thumb:

- Agent file = how the agent thinks.
- Guideline file = what process it follows.
- Template file = what the final document looks like.

## Naming Conventions

Use lowercase kebab-case filenames:

```txt
password-reset.md
inventory-sync.md
multi-tenant-access-control.md
```

Feature names should be stable across spec, QA, and security docs:

```txt
docs/ai/specs/proposed/password-reset.md
docs/ai/specs/implemented/password-reset.md
docs/ai/specs/qa_review_done/password-reset.md
docs/ai/specs/qa_changes_implemented/password-reset.md
docs/ai/security_review/password-reset.md
```

Test case documents:

```txt
docs/ai/test_cases/password-reset.md
```

## Standard Backend Commands

From the repo root:

```bash
npm run build
npm run test
npm run test:e2e
npm run test:cov
npm run lint
npm run start:dev
```

Notes:

- `npm run lint` may edit files because it uses `--fix`.
- App startup and some tests may need `DB_URL`.
- Documentation-only changes do not require build/test.

## External Packages

Agents must not install npm packages automatically.

If a feature needs a package, the agent should give you the exact command and wait.

Example:

```txt
This needs an external package.

Please run:

npm install bcrypt

After it finishes, reply "installed" and I will continue.
```

For dev dependencies:

```bash
npm install -D @types/bcrypt
```

Agents should not run install commands themselves and should not edit dependency files before you confirm installation.

## Repo-Specific Contract Reminder

This backend currently uses a global response envelope:

```txt
AppName
Version
status
error
body
message
```

Agents must treat this as an API contract unless the user explicitly approves changing it.

Product API routes should use the versioned prefix:

```txt
/api/v1
```

Root behavior:

```txt
GET /
GET /api/v1
```

`GET /` should remain available for basic service/root behavior. `GET /api/v1` should remain available as the version 1 API root.
