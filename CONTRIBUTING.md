# Contributing

Start with [the field guide](docs/index.md) and [code of conduct](CODE_OF_CONDUCT.md). Open an issue with a reproducible, sanitized example. Use a topic branch, a session record, Conventional Commits and one reviewable change per PR. Update both introductions when scope changes. Contributions use the MIT license.

Run python3 tools/check.py from the root with Python 3.10+ and Git. For the browser suite install playwright-core in a temporary directory, set NODE_PATH to its node_modules and CHROMIUM to the Chromium executable, then run node tests/site.cjs with the full local preview URL. Review narrow and wide layouts and keyboard focus.

For a handoff, start from STATUS.md and document outstanding assumptions. Never attach machine dumps.
