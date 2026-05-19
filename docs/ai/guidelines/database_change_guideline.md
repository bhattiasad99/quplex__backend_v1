# Database Change Guideline

Use this guideline for schema changes, TypeORM entity changes, migrations, indexes, constraints, or data backfills.

## Rules

- Treat database changes as production-impacting.
- Do not enable TypeORM `synchronize: true` for production-facing work.
- Prefer explicit migrations for schema changes.
- Consider existing data before adding constraints or non-null columns.
- Document rollback behavior.
- Document expected downtime or locking risk.

## Review Checklist

Check:

- nullable vs required fields
- default values
- unique constraints
- foreign keys
- cascade behavior
- indexes
- query performance
- migration ordering
- rollback feasibility
- data backfill strategy
- large table locking risk

## Safer Migration Pattern

For risky changes, prefer staged migrations:

1. Add nullable column or additive structure.
2. Deploy code that writes both old and new fields, if needed.
3. Backfill data.
4. Validate data.
5. Add constraints.
6. Remove old behavior in a later release.
