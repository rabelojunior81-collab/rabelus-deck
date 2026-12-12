# From observation to release

1. Capture IDEA in BRAIN, cite RES evidence and unresolved questions. Propose REQ with a user outcome. Resolve cross-cutting choices in ADR.
2. Ready means SPEC includes scope, exclusions, risk, acceptance examples and rollback. Select a small vertical slice for SPR, assign TASK, owner, paths and dependencies. Use four-digit IDs within each type, with three digits for sprints. Reserve unique IDs through an issue before parallel work.
3. Start SES from a recorded revision. Write a failing TEST for each behavior, implement the smallest change, refactor and rerun. For research use a predeclared EXP protocol. Record failures and corrections as separate EVT files. Never invent a red test retrospectively.
4. Review staged files, run checks and attach sanitized evidence. Done means acceptance passed, docs match behavior, claims released and remaining risks named. Link PR, commit and REL in follow-up records.
5. Review outcomes and surprises each sprint. Carry open questions to backlog. Append history, refresh STATUS and test recovery from a clean checkout.

Concurrent work uses independent branches and event files. On collisions keep both records, renumber unpublished entries and reconcile shared append-only tails against main. Git orders merged history. Timestamps are observational. A session claim is coordination, not a distributed lock.
