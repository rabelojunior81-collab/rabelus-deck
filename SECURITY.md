# Security and data boundaries

Report privately via GitHub Security Advisories under Security → Report a vulnerability. If unavailable, ask for a private channel without disclosing details. Include minimal synthetic reproduction, impact and affected revision. Maintainers triage privately, coordinate a fix and publish an advisory after mitigation. Only the latest tagged foundation is maintained.

| Class | Examples | Handling |
|---|---|---|
| PUBLIC | Reviewed docs, synthetic fixtures, source | Eligible for Git and review |
| INTERNAL | Drafts, unreviewed decisions | Local only under .local |
| PRIVATE | Device traces, serials, photos, paths, personal bindings | Keep offline, minimize retention |
| SECRET | Tokens, signing keys | External credential store only |

Default to INTERNAL. Promote only after redaction, metadata inspection and human review. Never collect unrelated keyboard input. Exclude raw dumps and screenshots. Ignore rules cannot protect tracked files. Inspect git diff --cached and run tools/check.py before committing. Checks are heuristic. Rotate exposed credentials immediately, suspend distribution, alert the owner and coordinate remediation. Record a sanitized incident. Privacy remediation overrides retention.

Pages publishes only the three reviewed website files. Pull requests receive no deployment credentials. Pin third-party actions by commit. Treat device macros and incoming contributions as untrusted.
