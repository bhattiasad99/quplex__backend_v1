# Spec Creation Guideline

Use this guideline with `docs/ai/agents/spec_writer_agent.md`.

## Purpose

A spec exists to make implementation safer, clearer, and reviewable before code changes begin.

It should answer:

- what are we building?
- why does it exist?
- who uses it?
- what must not change?
- how should the implementation behave?
- how will QA verify it?
- how do we roll it back?

## When To Create A Spec

Create a spec when the user asks for:

- spec
- PRD
- implementation document
- technical plan
- requirements document
- architecture document

Also recommend a spec for:

- new user-facing features
- API contract changes
- schema changes
- auth/security changes
- payment or billing changes
- multi-step workflows
- production-impacting refactors
- work that requires multiple agents

## When A Spec May Be Skipped

A spec may be skipped for:

- small typo fixes
- local documentation edits
- simple test-only changes
- narrow bugfixes with obvious behavior
- exploratory code questions

## Required Behavior

Before writing the spec:

1. Read `AGENTS.md`.
2. Read existing related specs, if any.
3. Read relevant code if current behavior matters.
4. Identify missing business, API, auth, data, or rollout context.
5. Ask clarification questions if critical context is missing.

## TDD Choice

If the user chose to create a spec, ask immediately:

```txt
Do you want a TDD approach for this spec?
```

If TDD is yes:

- use the automated testing agent and guideline
- inspect relevant code independently
- ask layman-friendly practical questions
- include the automated test plan inside the same spec file

If TDD is no:

- write the implementation spec without the full automated test plan
- keep any normal English test cases required by the spec template

## Quality Bar

A good spec:

- protects existing contracts
- defines non-goals
- lists edge cases
- includes deterministic acceptance criteria
- includes English test cases
- states technical constraints
- describes risks and rollback
- avoids unrelated redesigns
- can be executed by another agent without guessing

## Lifecycle

Use lifecycle folders:

```txt
docs/ai/specs/proposed/
docs/ai/specs/approved/
docs/ai/specs/implemented/
docs/ai/specs/qa_review_done/
docs/ai/specs/qa_changes_implemented/
docs/ai/specs/archived/
```

Suggested lifecycle:

1. Create in `proposed/`.
2. Move to `approved/` after human approval.
3. Move to `implemented/` after implementation is complete.
4. Move to `qa_review_done/` after QA is appended to the spec file.
5. Move to `qa_changes_implemented/` after selected QA changes or final QA approval are appended to the spec file.
6. Move to `archived/` when obsolete.
