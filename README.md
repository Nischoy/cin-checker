# CIN and LLPIN checker

Paste a list of Indian company (CIN) and LLP (LLPIN) numbers, one per line, and see what each one says.

**Live:** https://cin-checker-rosy.vercel.app

> This is a format check only. It does not prove that a company or LLP exists. Confirm on the MCA portal.

The check runs in your browser. There is no backend, and the app does not send or store what you paste.

## What it shows

- One of three results: **Invalid**, **Valid with warning** or **Valid format**
- For each problem: what is wrong and how to fix it, with the faulty characters highlighted where only part of the number is at fault
- For a CIN: company type with public/private ownership, state, year and listing status
- For an LLPIN: that it is an LLP. State and year are not encoded in an LLPIN
- Repeated entries, marked with the line where each first appeared
- Filters by result, and CSV export of the filtered list

## Run and test

Needs Node.js 22.12 or later (22.x, 24.x, or 26 and above).

```sh
npm install
npm run dev          # local site
npm test             # unit tests
npm run typecheck    # TypeScript only
npm run build        # type check, then build into dist/
npm run preview      # serve the built site
npm run test:rules   # regenerate docs/test-rules.md
```

[docs/test-rules.md](docs/test-rules.md) lists what each test checks.

## Code structure

```
index.html
src/
  main.ts              connects input, results and export
  core/                checking logic, no DOM
    check.ts           list in, report out
    normalize.ts       splits lines, trims, uppercases
    detect.ts          CIN, LLPIN or neither
    cin.ts             CIN rules
    llpin.ts           LLPIN rules
    issues.ts          error and warning builders
    describe.ts        display wording
    csv.ts             CSV export
    limits.ts          line and list limits
    types.ts
    data/
      states.ts        state and registrar codes
      companyTypes.ts  company type codes
      sources.ts       where the codes came from
  ui/                  input, filters, result cards, styles
tests/                 Vitest; mine.test.ts holds my own acceptance cases
ai-chats/              AI conversations used to build this
```

## Validation rules

Sources are company-data sites and guides, **not MCA notifications**. "Unverified" means no source was checked for that item.

### Input

- Spaces, tabs and zero-width characters are trimmed from both ends; `a–z` is uppercased.
- Blank lines are skipped; line numbers still match what you pasted.
- Spaces or punctuation inside a number are errors. They are not silently removed.

### CIN (21 characters)

Example: `U72200KA2020PTC098765` (made up)

| Characters | Part | Invalid when | Source |
| --- | --- | --- | --- |
| 1 | Listing status | not `L` or `U` | [Falcon Ebiz][falcon] |
| 2–6 | Industry code | not 5 digits | [Falcon Ebiz][falcon] |
| 7–8 | State / registrar code | not in the list below | [Falcon Ebiz][falcon] |
| 9–12 | Year | not 4 digits, before 1850, or after the current year in India (by your device's clock) | 1850 limit unverified |
| 13–15 | Company type | not in the list below | see below |
| 16–21 | Registration number | not 6 digits, or `000000` | layout: [Falcon Ebiz][falcon]; `000000` rule unverified |

The industry code is **not** looked up in the NIC classification. `99999` is accepted.

A wrong length, or a character that is not a letter or digit, is reported on its own, because the positions can no longer be trusted. Otherwise all segment errors are reported together.

### CIN warnings

| Warning | Source |
| --- | --- |
| Industry code is `00000` | unverified |
| Older or alternate state code | see state codes |
| `DC`, `MR`, `ME`, `UW` or `WR` with a year before 2026 | [Falcon Ebiz][falcon] for the codes; the warning is this tool's own rule |
| `OPC` with a year before 2014 | unverified |
| Listed (`L`) with type `FTC` | unverified |

### State codes

Current codes, from [Falcon Ebiz][falcon]:

`AN` `AP` `AR` `AS` `BR` `CH` `CT` `DC` `DD` `DL` `DN` `GA` `GJ` `HP` `HR` `JH` `JK` `KA` `KL` `LD` `LH` `ME` `MH` `ML` `MN` `MP` `MR` `MZ` `NL` `OD` `PB` `PN` `PY` `RJ` `SK` `TN` `TR` `TS` `TZ` `UP` `UT` `UW` `WB` `WR`

Older or alternate codes, accepted with a warning:

| Code | Usual code | Source |
| --- | --- | --- |
| `TG` | `TS` | [Falcon Ebiz][falcon] |
| `OR` | `OD` | [Falcon Ebiz][falcon] |
| `UR` | `UT` | [Falcon Ebiz][falcon] |
| `UA` | `UT` | **unverified** |
| `BH` | `BR` | **unverified** |
| `CG` | `CT` | **unverified** |

### Company type codes

| Code | Shown as | Ownership | Source |
| --- | --- | --- | --- |
| `PTC` | Private limited company | Private | [Corpbiz][corpbiz] |
| `PLC` | Public limited company | Public | [Corpbiz][corpbiz] |
| `OPC` | One Person Company | Private | [Corpbiz][corpbiz] |
| `FTC` | Subsidiary of a foreign company | Private | [Corpbiz][corpbiz] |
| `NPL` | Section 8 (non-profit) company | Not specified in code | [Corpbiz][corpbiz] |
| `GOI` | Central government company | Not specified in code | [Corpbiz][corpbiz] |
| `SGC` | State government company | Not specified in code | [Corpbiz][corpbiz] |
| `ULL` | Unlimited public company | Public | [Corpbiz][corpbiz] |
| `ULT` | Unlimited private company | Private | [Corpbiz][corpbiz] |
| `GAP` | General association (public) | Public | [Corpbiz][corpbiz] |
| `GAT` | General association (private) | Private | [Corpbiz][corpbiz] |
| `FLC` | Financial lease company (public) | Public | [Corpbiz][corpbiz]; disputed, see below |
| `PLN` | Nidhi company (public) | Public | [a company record using it][pln] |

### LLPIN

Three letters, a hyphen and four digits, for example `AAB-1234`. This format rule is unverified.

- A missing hyphen (`AAB1234`) is a warning, and the hyphenated form is shown.
- `0000` as the number is invalid.
- There is no upper limit on the letters.

## Limits

- **100 characters per line.** Longer lines are reported invalid and shown cut short.
- **5,000 non-blank lines per check.** The page says how many were not checked and where they start.
- Results are drawn 100 at a time.

## Known gaps and doubts

- No registry lookup, so a well-formed number may belong to nobody.
- Only CINs and LLPINs are supported; other identifiers are reported as invalid.
- `FLC`: [Falcon Ebiz][falcon] describes it as a public subsidiary of a foreign company instead.
- `TG` and `TS`: this tool treats `TG` as the older code. Confirm against the certificate.
- For an unknown company type, the screen says "Not recognised" but the CSV says "Could not be read".

[falcon]: https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html
[corpbiz]: https://corpbiz.io/cin-corporate-identification-number
[pln]: https://www.tofler.in/nischay-nidhi-limited/company/U65929BR2020PLN045066
