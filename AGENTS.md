# Rabelus Deck • operating instructions

This repository has its own scope. Never import identities, private memory or credentials from adjacent projects. Use these instructions in Codex, Claude Code, OpenCode and human handoffs. Point other clients here if discovery is manual.

1. Read STATUS.md, GOVERNANCE.md, SECURITY.md, docs/index.md and the active sprint. Check git status and the latest events. Record the base commit.
2. Claim one task and its paths in a distinct session using templates/session.md. Use a branch per task. Coordinate shared paths before editing. Preserve concurrent changes and report conflicts to the maintainer.
3. Follow docs/methodology/process.md. Label assumptions. Record observable tool, model and effort only. Never publish prompts, hidden reasoning or personal system state.
4. Keep device access read-only unless separately authorized. No firmware writes, permission changes, background services or remote actions by default.
5. Run python3 tools/check.py and the applicable acceptance tests. Review staged changes including metadata. Append events and CHANGELOG.md, update STATUS.md and close claims with evidence and next action. Never rewrite historical entries.
