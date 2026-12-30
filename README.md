# CIN and LLPIN checker

Paste a list of CINs and LLPINs and see what each one means. Runs in the browser, no backend.

    npm install
    npm run dev         # local site
    npm run build       # type check, then build into dist/
    npm test            # unit tests
    npm run typecheck
    npm run test:rules  # regenerates docs/test-rules.md

## Limits
- 100 characters per line. A CIN is 21; longer lines are reported invalid and shown truncated.
- 5,000 non-blank lines per run. The rest are counted and reported, never dropped silently.

## Open doubts
- Code sources in `src/core/data/` are company-data sites and guides, not MCA notifications.
- CG, BH and UA have no source and are marked `unverified`.
- FLC: sources disagree on its meaning (financial lease vs. foreign subsidiary).
- TG is treated as an older variant of TS; sources and vehicle-code usage make this easy to confuse.
- A valid format does not mean the company or LLP exists. Check the MCA portal.
