# CIN and LLPIN checker

**Created:** 12/30/2026 16:28:18  
**Updated:** 12/31/2026 3:11:07  
**Exported:** 12/31/2026 3:12:06  
**Link:** [Original chat](<https://claude.ai/chat/e852cb7a-2f5c-3a4b-9310-f7bf838a3ef0>)  

## User:

> 12/30/2026 16:28:19

```text
Example CIN: U12345KA2020PTC098765

1. Listing status (1 character): L for listed or U for unlisted.
2. Industry code (5 digits): Economic activity / NIC classification.
3. State code (2 letters): State of the registered office (e.g., KA for Karnataka, MH for Maharashtra).
4. Incorporation year (4 digits): Year the company registered.
5. Company type (3 letters): Entity form (e.g., PTC for private limited, PLC for public limited, OPC for One Person Company).
6. ROC registration number (6 digits): Unique registration number in that ROC series.

Unlike a CIN, an LLPIN is much shorter and follows a simple sequential structure 
Example LLPIN: AAB-1234

1. First 3 characters (Letters): An alphabetical sequence assigned sequentially by the MCA (e.g., AAA, AAB, AAC).
2. Hyphen (-): A separator between the letters and numbers.
3. Last 4 characters (Digits): A sequential number series (0001 to 9999).

Other company types:

Instead of PTC (Private) or PLC (Public), we will occasionally see unusual codes for specialized entities:
1. FTC: Indian subsidiary of a foreign company (e.g., U72200KA2004FTC034567).
2. NPL: Section 8 (Non-Profit / Charitable) company.
3. GOI / SGC: Central Government of India (GOI) or State Government (SGC) owned companies.
4. ULL / ULT: Unlimited liability public (ULL) or private (ULT) companies.
5. GAP / GAT: Guarantee and association companies (public/private).
6. FLC: Public financial lease companies.

Example CIN:

Reliance Industries Limited - L17110MH1973PLC019786
Infosys Limited - L85110KA1981PLC013115
HDFC Bank Limited - L65920MH1994PLC080618
Tata Consultancy Services Limited - L22210MH1995PLC084781
Zerodha Broking Limited - U65929KA2018PLC116815

Example LLPIN:

Ernst & Young LLP - AAB-4343 - RoC Haryana (Gurugram)
Deloitte Haskins & Sells LLP - AAB-8737 - RoC Mumbai
B S R & Co. LLP (KPMG affiliate) - AAB-8181 - RoC Mumbai
Price Waterhouse Chartered Accountants LLP - AAC-5001 - RoC Delhi
KPMG Assurance and Consulting Services LLP - AAT-0367 - RoC Mumbai

List of State Codes, including older or alternate ones:

+---------------------------------------+------------------------+-----------------------------------+------------------------------------------------------------+
| State / Union Territory               | Primary / Current Code | Older / Alternate / Sub-ROC Codes | Notes                                                      |
+---------------------------------------+------------------------+-----------------------------------+------------------------------------------------------------+
| Andaman & Nicobar Islands             | AN                     | -                                 |                                                            |
| Andhra Pradesh                        | AP                     | -                                 |                                                            |
| Arunachal Pradesh                     | AR                     | -                                 |                                                            |
| Assam                                 | AS                     | -                                 |                                                            |
| Bihar                                 | BR                     | BH (rare legacy)                  |                                                            |
| Chandigarh                            | CH                     | -                                 |                                                            |
| Chhattisgarh                          | CT                     | CG                                | Both CT and CG appear in active MCA records                |
| Dadra & Nagar Haveli and Daman & Diu  | DN, DD                 | -                                 | Merged into one UT in 2020, but MCA retains separate codes |
| Delhi                                 | DL, DC                 | -                                 | DC added Feb 2026 for ROC Delhi-II                         |
| Goa                                   | GA                     | -                                 |                                                            |
| Gujarat                               | GJ                     | -                                 |                                                            |
| Haryana                               | HR                     | -                                 |                                                            |
| Himachal Pradesh                      | HP                     | -                                 |                                                            |
| Jammu & Kashmir                       | JK                     | -                                 |                                                            |
| Jharkhand                             | JH                     | -                                 |                                                            |
| Karnataka                             | KA                     | -                                 |                                                            |
| Kerala                                | KL                     | -                                 |                                                            |
| Ladakh                                | LH                     | JK (pre-2019)                     | Separated from J&K in 2019                                 |
| Lakshadweep                           | LD                     | -                                 |                                                            |
| Madhya Pradesh                        | MP                     | -                                 |                                                            |
| Maharashtra                           | MH, PN, MR, ME         | -                                 | PN = Pune; MR = Mumbai-II (Navi Mumbai); ME = Nagpur       |
| Manipur                               | MN                     | -                                 |                                                            |
| Meghalaya                             | ML                     | -                                 |                                                            |
| Mizoram                               | MZ                     | -                                 |                                                            |
| Nagaland                              | NL                     | -                                 |                                                            |
| Odisha                                | OD                     | OR                                | Changed after Orissa was renamed Odisha                    |
| Puducherry                            | PY                     | -                                 | Retained PY even after Pondicherry became Puducherry       |
| Punjab                                | PB                     | -                                 |                                                            |
| Rajasthan                             | RJ                     | -                                 |                                                            |
| Sikkim                                | SK                     | -                                 |                                                            |
| Tamil Nadu                            | TN, TZ                 | -                                 | TN = ROC Chennai; TZ = ROC Coimbatore                      |
| Telangana                             | TS                     | TG, AP (pre-2014)                 | TG used after 2014 split, later updated to TS              |
| Tripura                               | TR                     | -                                 |                                                            |
| Uttar Pradesh                         | UP, UW                 | -                                 | UP = ROC Kanpur; UW = ROC UP-II (Noida)                    |
| Uttarakhand                           | UT                     | UR, UA (legacy)                   | UR stood for Uttaranchal; changed to UT after renaming     |
| West Bengal                           | WB, WR                 | -                                 | WB = ROC Kolkata-I; WR = ROC Kolkata-II                    |
+---------------------------------------+------------------------+-----------------------------------+------------------------------------------------------------+

CIN Validation Rules (21 Characters):

Format: [1: Listing][2–6: NIC][7–8: State/ROC][9–12: Year][13–15: Type][16–21: Reg No]
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| Segment             | Positions | Valid Rule & Allowed Values                | What Counts as Impossible / Invalid        |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| Listing Status      | 1         | Strictly L (Listed) or U (Unlisted).       | Any other letter (e.g., P, A) or a digit.  |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| Industry Code (NIC) | 2–6       | 5 numeric digits (01110 to 99000) matching | Letters, 00000, or codes starting with 00  |
|                     |           | the National Industrial Classification     | or 999 (no NIC division exists there).     |
|                     |           | (NIC-2004 / NIC-2008).                     |                                            |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| State / ROC Code    | 7–8       | 2 uppercase letters from the official MCA  | Numbers, standard ISO codes not used by    |
|                     |           | ROC list (e.g., MH, PN, KA, DL, DC).       | MCA (e.g., UK for Uttarakhand, TS if not   |
|                     |           |                                            | issued by MCA—note TG is standard while TS |
|                     |           |                                            | is rare/non-ROC), or unrecognized pairs    |
|                     |           |                                            | like XX.                                   |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| Incorporation Year  | 9–12      | 4 digits between 1850 and the current year | Future years (2027+), pre-corporate        |
|                     |           | (2026).                                    | history (< 1850; the Joint Stock Companies |
|                     |           |                                            | Act in India started in 1850, and the      |
|                     |           |                                            | oldest surviving registered companies date |
|                     |           |                                            | to the 1850s–1860s), or letters.           |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| Company Type        | 13–15     | 3 uppercase letters from the fixed MCA     | LLP (LLPs never get a CIN), PVT, LTD, or   |
|                     |           | code list: PTC, PLC, OPC, FTC, NPL, GOI,   | random 3-letter strings.                   |
|                     |           | SGC, ULL, ULT, GAP, GAT, FLC, NTH (Nidhi). |                                            |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| ROC Reg. Number     | 16–21     | 6 numeric digits (000001 to 999999),       | 000000, fewer/more than 6 digits, or       |
|                     |           | zero-padded on the left.                   | alphanumeric characters.                   |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+


Cross-Field Consistency Rules (Logical "Impossible" Combinations)

Even if each individual block looks valid, certain combinations cannot exist in the MCA database:
• Pre-2013 OPC: One Person Companies were introduced by the Companies Act, 2013 (effective April 1, 2014). A CIN with OPC and a year before 2014 is impossible.
• Post-2026 Sub-ROC Codes Before 2026: Codes DC, MR, ME, UW, and WR were created in February 2026. Unless a legacy company shifted its office or changed status in/after 2026, a brand-new registration in 2020 cannot have MR or DC.
• Foreign Subsidiary (FTC) + Listed (L): An FTC is an Indian private/wholly-owned subsidiary of a foreign body corporate; L paired with FTC is functionally anomalous (listed entities convert to PLC).
• No Checksum Digit: Unlike PAN, GSTIN, or Aadhaar, a CIN has no mathematical check digit. You can verify structural validity via regex, but live existence can only be confirmed against the MCA Master Data Portal.

LLPIN Validation Rules (8 Characters with Hyphen):

Format: [1–3: Letters]-[4–7: Digits] (e.g., AAB-4343)
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| Segment             | Positions | Valid Rule & Allowed Values                | What Counts as Impossible / Invalid        |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| Alphabetical Series | 1–3       | 3 uppercase letters starting from AAA      | Numbers, lowercase letters, or high        |
|                     |           | upward sequentially (AAA, AAB ... AAZ,     | unissued prefixes like ZZZ or MXX (as of   |
|                     |           | ABA, etc.).                                | 2026, MCA issuance is still in the         |
|                     |           |                                            | ACx–ADx range, roughly 350,000–450,000     |
|                     |           |                                            | total LLPs registered since 2009).         |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| Separator           | 4         | Strictly a single hyphen -. (Note: Some    | Spaces, slashes (/), or underscores (_).   |
|                     |           | legacy MCA forms omit the hyphen, storing  |                                            |
|                     |           | it as 7 characters like AAB4343.)          |                                            |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+
| Sequence Number     | 5–8       | 4 numeric digits from 0001 to 9999.        | 0000 (each 3-letter block starts at 0001), |
|                     |           |                                            | letters, or 5+ digits.                     |
+---------------------+-----------+--------------------------------------------+--------------------------------------------+

What an LLPIN can't tell you: it carries no coded information, so state, year and listing should show as unavailable.

Deriving Entity Type: Company vs. LLP:

• 21-character string matching ^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$ → Company
• 7-character string (8 with hyphen) matching ^[A-Z]{3}-?[0-9]{4}$ → Limited Liability Partnership (LLP)

Deriving Ownership: Public vs. Private:

• For an LLP (LLPIN): Always display Not Applicable (or Unavailable). Under the LLP Act, 2008, LLPs do not have a "public vs. private" classification.
• For a Company (CIN): Read the 3-letter entity classification code at positions 13–15. Only map Public or Private when the code explicitly defines it; for special-category codes, display the exact category and mark Public/Private as Not Specified in Code (since a Section 8 NPL or Government GOI company can be incorporated as either private or public in its Memorandum of Association without changing those 3 letters).

+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| CIN Code (Pos. 13–15) | Entity Classification             | Public vs. Private Output      | Derivation Rule                            |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| PTC                   | Private Limited Company           | Private                        | Explicit in code (Private Trading Company) |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| OPC                   | One Person Company                | Private                        | Legally a sub-type of Private Company      |
|                       |                                   |                                | (Sec. 2(62), Companies Act, 2013)          |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| ULT                   | Unlimited Private Company         | Private                        | Explicit in code (UnLimited                |
|                       |                                   |                                | Trading/Private)                           |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| GAT                   | Guarantee & Association (Private) | Private                        | Explicit in code (Guarantee & Association  |
|                       |                                   |                                | Trading/Private)                           |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| FTC                   | Foreign Company Subsidiary        | Private (usually) / Subsidiary | Incorporated in India as a subsidiary of a |
|                       |                                   |                                | foreign body corporate; safest UI label is |
|                       |                                   |                                | Foreign Subsidiary (Private) or Not        |
|                       |                                   |                                | Specified                                  |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| PLC                   | Public Limited Company            | Public                         | Explicit in code (PubLic Company)          |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| ULL                   | Unlimited Public Company          | Public                         | Explicit in code (UnLimited Liability      |
|                       |                                   |                                | Public)                                    |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| GAP                   | Guarantee & Association (Public)  | Public                         | Explicit in code (Guarantee & Association  |
|                       |                                   |                                | Public)                                    |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| FLC                   | Financial Lease Company (Public)  | Public                         | Legacy public financial/leasing company    |
|                       |                                   |                                | classification                             |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| NPL                   | Section 8 (Non-Profit) Company    | Not Specified in Code          | Can be registered as either private or     |
|                       |                                   |                                | public; NPL masks the distinction          |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| GOI                   | Central Government Company        | Not Specified in Code          | Can be structured as private or public     |
|                       |                                   |                                | under Sec. 2(45); GOI does not reveal      |
|                       |                                   |                                | which                                      |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| SGC                   | State Government Company          | Not Specified in Code          | Can be structured as private or public;    |
|                       |                                   |                                | SGC does not reveal which                  |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+
| NTH                   | Nidhi Company                     | Public                         | Under Sec. 406 & Nidhi Rules, 2014, every  |
|                       |                                   |                                | Nidhi company must be a Public Company     |
+-----------------------+-----------------------------------+--------------------------------+--------------------------------------------+

"We identify Company vs. LLP from the ID's structure (21-character CIN vs. 7-character LLPIN). For companies, Public vs. Private is read directly from characters 13–15 (such as PTC for Private or PLC for Public). Special classifications like NPL (Section 8 Non-Profit), GOI (Central Government), and SGC (State Government) do not encode public or private status in the CIN itself, so we display them as Not Specified rather than guessing."		
```

I need to build this: The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

* Valid or not (and if not, exactly what is wrong)
* Company or LLP
* Listed or unlisted
* State
* Year of incorporation
* Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

* How clear and pleasant it is to use, the first time, with no instructions
* Layout, typography, spacing and colour
* How it looks and works on a phone as well as on a laptop
* What it shows when the input is empty, wrong, or very long

It's for CAs, lawyers and business owners, so it has to be clear
on first use, on phone and laptop.

Here are my notes on the CIN and LLPIN formats: 

What I want:
- Runs fully in the browser, TypeScript + Vite, no backend
- Three results: invalid, valid with warning, valid format
- Trim spaces and uppercase the input before checking
- Every error says what's wrong, where, and how to fix it

Before any code, tell me which parts of my notes you doubt,
then propose a file structure and data types.

## Assistant:

> 12/30/2026 16:29:11 · claude-sonnet-5-6

> Checking the CIN format and the memory notes.

I'll check your notes against public sources first, so my doubts have evidence behind them.

> Verifying the listed codes against the notes' rules.

I checked your notes against public sources, mostly company-data sites and blogs rather than MCA documents. No code yet.

## What I doubt in your notes

**These would reject or mislabel real companies**

1. **"NIC codes starting 999 are impossible."** This is wrong. For example, Cineyug Entertainment's CIN is U99999MH1997PTC110002. Check only for 5 digits, with at most a warning for `00000`.
2. **NTH for Nidhi companies.** I found no support for NTH. The code I did find is PLN, as in U65929BR2020PLN045066. Many other Nidhi companies simply carry PLC.
3. **Year capped at 2026.** It's 30 December, so a hardcoded limit breaks on Friday. Read the current year from the clock.
4. **OPC before 2014 is "impossible".** I believe an older company that converts to OPC keeps its original year, so make this a warning. Your heading also says 2013 while the rule says 2014.

**These contradict themselves or are out of date**

5. **TS and TG.** Your state table makes TS current, but your validation table calls TG standard. Accept both without a warning. One recent guide says TS replaced the earlier TG.
6. **LLPIN range and LLP count.** An LLP incorporated in July 2026 already has ACZ-9026. ACZ is the 78th letter block, so numbering has reached about 780,000, well above your 350,000–450,000. Set no upper limit on the letters.
7. **LLPIN length.** You call it both 7 and 8 characters. Accept `AAB4343` with a warning and show the hyphenated form.

**Keep these, but soften them**

8. **DC, MR, ME, UW, WR with an old year.** Keep it as a warning, never an error. Sources disagree on whether any existing CINs were rewritten in the 2026 reorganisation.
9. **Code expansions.** "Private Trading Company" looks invented. Show only plain labels such as "Private limited company".
10. **Example companies.** I haven't verified your LLPIN examples or most of the CINs, so don't show them in the UI as facts about those firms yet.

## File structure

```
src/
  core/            pure logic, no DOM
    types.ts
    normalize.ts   split lines, trim, uppercase
    detect.ts      CIN, LLPIN or unknown
    cin.ts
    llpin.ts
    check.ts       list in, results out
    data/
      states.ts
      companyTypes.ts
  ui/
    input.ts
    summary.ts     counts and filters
    results.ts     table on laptop, cards on phone
    styles.css
  main.ts
tests/             Vitest: cin, llpin, check
ai-chats/
index.html
README.md          rules, sources, known doubts
```

## Data types

```ts
type Status = 'invalid' | 'warning' | 'valid';
type EntityKind = 'company' | 'llp' | 'unknown';
type Ownership = 'public' | 'private' | 'not-specified' | 'not-applicable';

interface Issue {
  severity: 'error' | 'warning';
  code: string;          // e.g. 'CIN_YEAR_FUTURE'
  start: number;         // 0-based, in the cleaned value
  end: number;           // exclusive, for highlighting
  problem: string;       // what's wrong
  fix: string;           // how to fix it
}

interface Decoded {      // a field is null if it can't be read
  listed: boolean | null;
  nicCode: string | null;
  stateCode: string | null;
  stateName: string | null;
  year: number | null;
  typeCode: string | null;
  typeLabel: string | null;   // "One Person Company"
  ownership: Ownership | null;
  regNumber: string | null;
}

interface CheckResult {
  line: number;          // line in the pasted text
  raw: string;
  value: string;         // trimmed and uppercased
  kind: EntityKind;
  status: Status;        // derived from issues
  issues: Issue[];
  decoded: Decoded | null;
}
```

Two choices are built into this. All problems on a line are reported at once, and readable parts are still decoded when a line is invalid.

For messy input, I suggest skipping blank lines and marking repeats as duplicates. Spaces or punctuation inside an ID would be errors with a suggested fix, not silently removed.

If you're happy with this, I'll start with `core/` and its tests. Change anything you disagree with first, especially items 4 and 8, which are judgement calls.

## User:

> 12/30/2026 16:30:55

I checked both. U99999MH1997PTC110002 is
Cineyug Entertainment's and PLN is a real Nidhi company code. So accept
99999, add PLN and drop NTH.

Unknown state or type code = invalid, but word it as "not a code
this tool recognises". Known variants are warnings.

Before you code, add these:
- LLPIN without a hyphen (AAB4343): accept with a warning and show
  the corrected form
- LLP results: listed = "Not applicable", state and year =
  "Not encoded in LLPIN"
- Skip blank lines but keep original line numbers
- Set a limit for very long lines and large lists, and tell me
  what you chose and why
- Keep the source or "unverified" next to each code in data/

Then write core/ and data/ only, with tests. No UI yet. For each
test, say which rule it checks.

## Assistant:

> 12/30/2026 16:33:07 · claude-sonnet-5-6

> Writing the validation rules for the company-number checker.

I'll look up sources for the codes first, then write `core/` and `data/` with tests, and run them before sending.

`core/` and `data/` are written, with no UI. All 73 tests pass and the type check is clean. The project is in `cin-checker-core.zip`, and `test-rules.md` lists the rule each test checks.

**Limits**
- **100 characters per line.** A CIN is 21, so this leaves room for stray quotes or a label. A longer line is marked invalid and shown cut to 40 characters.
- **5,000 non-blank lines per run.** This caps what the results view has to draw; checking 5,000 took 17 ms here. The report says how many lines were skipped and where skipping started.

**What the tests cover**

| Test group | Rules checked |
|---|---|
| CIN structure | 21 characters, no junk inside, each segment's format, 99999 accepted |
| State codes | unknown is invalid, older variants warn, 2026 codes with an earlier year warn |
| Year | 1850 to the current year in India, so 2027 becomes valid at midnight IST |
| Company type | ownership for all 13 codes including PLN; NTH and LLP rejected |
| Cross-field | OPC before 2014 and listed FTC warn |
| LLPIN | shape, missing hyphen, "Not applicable" and "Not encoded in LLPIN" wording |
| Input and limits | trimming, line numbers, duplicates, long lines, large lists |
| Data | every code has a source or `unverified` |

**Choices to check**
- **TG now warns.** You said known variants are warnings, so this replaces my earlier suggestion to accept it silently. TS raises nothing.
- **Sources are weak.** They are company-data sites and guides, not MCA notifications. CG, BH and UA are `unverified`.
- **FLC is disputed.** One source calls it a financial lease company, another a foreign subsidiary. I kept your meaning and noted the conflict in the code. Both say it's public.
- **Additions you didn't ask for.** Repeated entries are marked with the first line they appeared on, and `00000` as an industry code gets a warning.

Next is the UI. Save your chats as you go, since the submission needs them unedited in `ai-chats/`.

> File: [cin-checker-core.zip](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/6e86538b-9272-42bb-a77a-e89b7e571fbd/contents)

> File: [test-rules.md](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/db64e8cd-fc49-4cab-8a1c-e03d4ac9889f/contents)

## User:

> 12/30/2026 16:47:03

Create tests/mine.test.ts with these cases. The expected results
are mine, so don't change them to make a test pass. If one fails,
tell me why first.

1. L99999MH1863PLC000002 -> valid, listed, Maharashtra, 1863,
   public
2. U65990KL2021PLN067680 -> valid, unlisted, Kerala, 2021, Nidhi
3. "  l99999mh1863plc000002  " -> same result as case 1
4. U72200KA2013OPC123456 -> warning (OPC before 2014)
5. U72200KA2014OPC123456 -> valid, no warning
6. U72200KA1849PTC123456 -> invalid, error on the year

Give me the complete file contents in one code block.

## Assistant:

> 12/30/2026 16:47:29 · claude-sonnet-5-6

All six of your cases passed on the first run, so there are no failures to explain and no expected result or checker code changed. The full suite is now 79 of 79, and the type check is clean.

`tests/mine.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { check } from '../src/core/check';

// Fixed clock so results do not change with the date the tests run.
const NOW = new Date('2026-12-30T10:00:00Z');
const one = (input: string) => check(input, NOW).results[0]!;
const val = <T>(value: T) => ({ kind: 'value' as const, value });

const expectCase1 = (input: string) => {
  const r = one(input);
  expect(r.status).toBe('valid');
  expect(r.issues).toEqual([]);
  expect(r.kind).toBe('company');
  expect(r.decoded?.listed).toEqual(val(true));
  expect(r.decoded?.stateName).toEqual(val('Maharashtra'));
  expect(r.decoded?.year).toEqual(val(1863));
  expect(r.decoded?.ownership).toEqual(val('public'));
};

describe('my cases', () => {
  it('1. listed public company from 1863 is valid', () => {
    expectCase1('L99999MH1863PLC000002');
  });

  it('2. unlisted Nidhi company in Kerala is valid', () => {
    const r = one('U65990KL2021PLN067680');
    expect(r.status).toBe('valid');
    expect(r.issues).toEqual([]);
    expect(r.decoded?.listed).toEqual(val(false));
    expect(r.decoded?.stateName).toEqual(val('Kerala'));
    expect(r.decoded?.year).toEqual(val(2021));
    expect(r.decoded?.typeCode).toEqual(val('PLN'));
    expect(r.decoded?.typeLabel).toEqual(val(expect.stringContaining('Nidhi')));
  });

  it('3. lower case with surrounding spaces gives the same result as case 1', () => {
    const messy = '  l99999mh1863plc000002  ';
    expectCase1(messy);
    // Everything except the untouched original text must match.
    const { raw: _a, ...fromMessy } = one(messy);
    const { raw: _b, ...fromClean } = one('L99999MH1863PLC000002');
    expect(fromMessy).toEqual(fromClean);
  });

  it('4. OPC in 2013 is a warning', () => {
    const r = one('U72200KA2013OPC123456');
    expect(r.status).toBe('warning');
    expect(r.issues.map((i) => i.code)).toEqual(['CIN_OPC_BEFORE_2014']);
  });

  it('5. OPC in 2014 is valid with no warning', () => {
    const r = one('U72200KA2014OPC123456');
    expect(r.status).toBe('valid');
    expect(r.issues).toEqual([]);
  });

  it('6. year 1849 is invalid, with the error on the year', () => {
    const r = one('U72200KA1849PTC123456');
    expect(r.status).toBe('invalid');
    expect(r.issues).toHaveLength(1);
    // Characters 9-12, as 0-based start and exclusive end.
    expect(r.issues[0]).toMatchObject({ severity: 'error', code: 'CIN_YEAR_EARLY', start: 8, end: 12 });
  });
});
```

Two points on how I read your cases:
- **Case 3:** "same result" compares everything except `raw`, which keeps your original spacing and lower case on purpose.
- **Cases 4 and 6:** each must raise exactly that one issue, so an extra, unexpected warning or error would also fail the test.

The updated `cin-checker-core.zip` includes this file.

> File: [cin-checker-core.zip](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/53de3c1d-1447-4297-ba41-112aad3b0831/contents)

## User:

> 12/30/2026 16:48:47

RUN  v5.1.2 C:/Users/nisch/Downloads/cin-checker-core

 ✓ tests/data.test.ts (2 tests) 4ms
 ✓ tests/mine.test.ts (6 tests) 7ms
 ✓ tests/llpin.test.ts (12 tests) 6ms
 ✓ tests/cin.test.ts (50 tests) 12ms
 ✓ tests/input.test.ts (9 tests) 16ms

 Test Files  5 passed (5)
      Tests  79 passed (79)
   Start at  16:48:23
   Duration  315ms (transform 44%, import 38%, tests 10%, worker 8%)

## Assistant:

> 12/30/2026 16:48:55 · claude-sonnet-5-6

79 of 79 on your Windows machine too, matching my run.

Before the UI, this is a good point to commit, so your repo history shows the logic and tests came first. From the project folder:

```
git init
git add .
git commit -m "Add CIN and LLPIN checking logic with tests"
```

`node_modules` is already in `.gitignore`. Also export your chats so far into `ai-chats/`, unedited.

For the UI, this is what I plan to build:
- **Input:** one large box with an example button, so a first-time user can try it without having a CIN handy.
- **Summary:** counts of invalid, warning and valid, which also filter the list.
- **Results:** a table on laptop and cards on phone, with the faulty characters highlighted next to the problem and the fix.
- **Edge cases:** clear messages for empty input, over-long lines and lists beyond 5,000.

Say "go" to start, or tell me what to change.

## User:

> 12/30/2026 16:50:31

The plan is good. Add:
- CSV export of the results shown under the current filter
- "Format check only, not proof the company exists" by the results
- Status shown with a word and icon, not just colour
- Duplicates marked with the first line number
- Smooth with 5,000 lines on a phone: show results in batches
- A clear button, and a note that data stays in the browser

Keep styling minimal for now. Give me complete files, and tell me
which are new and which replace existing ones.

## Assistant:

> 12/30/2026 16:52:15 · claude-sonnet-5-6

> Planning the rest of the interface.

I'll build the UI, then try it in a real browser at phone and laptop widths with 5,000 lines before sending it.

> Testing why text entry stalls under throttling.

The large-list step timed out while filling the box. I'll measure whether that's the test tool or a real slowdown when someone pastes.

> Used tool

## User:

> 12/30/2026 20:38:33

The plan is good. Add:
- CSV export of the results shown under the current filter
- "Format check only, not proof the company exists" by the results
- Status shown with a word and icon, not just colour
- Duplicates marked with the first line number
- Smooth with 5,000 lines on a phone: show results in batches
- A clear button, and a note that data stays in the browser

Keep styling minimal for now. Give me complete files, and tell me
which are new and which replace existing ones

## Assistant:

> 12/30/2026 20:39:19 · claude-sonnet-5-6

The UI is already written and builds, so I'm finishing the browser checks and then sending you the files.

The UI is built, and the changes are in `cin-checker-ui.zip`. Extract it into your `cin-checker-core` folder, keeping the folders, and accept the overwrites. Then run `npm run dev`.

**New files**

| File | What it does |
|---|---|
| `index.html` | the page |
| `vite.config.ts` | makes the build work in a sub-folder, such as GitHub Pages |
| `src/main.ts` | connects input, results and export |
| `src/core/csv.ts` | builds the CSV |
| `src/ui/input.ts` | Check, example and Clear buttons |
| `src/ui/summary.ts` | counts and filters |
| `src/ui/results.ts` | rows, in batches of 100 |
| `src/ui/dom.ts`, `src/ui/icons.ts` | small helpers |
| `src/ui/styles.css` | minimal styling, cards on phones |
| `tests/csv.test.ts` | 3 CSV tests |

**Replaced files**
- `src/core/describe.ts`: adds the labels shared by the screen and CSV
- `package.json`: adds `dev`, `build` and `preview`
- `tsconfig.json`: adds browser types
- `README.md` and `docs/test-rules.md`: updated

Your `tests/mine.test.ts` is unchanged.

**What I checked**
- The build succeeds and all 82 tests pass.
- In a headless browser at phone and laptop widths, there was no sideways scrolling or console errors.
- With 5,005 lines and the processor slowed 4×, results appeared in about a quarter of a second. That is a simulation, so try it on your own phone once it's online.

**Added beyond your list**
- The CSV neutralises pasted text starting with `=`, `+`, `-` or `@`, so Excel doesn't run it as a formula.
- If you edit the box after checking, a note says the results are out of date.

To save this step:

```
git add .
git commit -m "Add UI: filters, CSV export, batched results"
```

> File: [cin-checker-ui.zip](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/dfc64724-b96d-441e-ab5c-3f7a8d2f42be/contents)

## User:

> 12/31/2026 1:54:41

Improve the UI. Don't touch core/ or data/. Return only changed files.

Fixes:
1. Rename the "Listed" field to "Listing status"
2. Unknown state shows "Not recognised (XX)", not "Could not be read"
3. Show the number with highlights once per result, then its problems
4. Make results compact: type, state and year first; no repeated LLP field
5. Remove "6 checked"

Design:
1. Calm, professional: white cards on light grey, one dark blue accent
2. "Check" is the primary button, the others secondary
3. Status as a coloured badge with icon and word
4. Details in a compact grid, two columns on phone
5. Small format-check note above the results
6. Consistent spacing and readable contrast

## Assistant:

> 12/31/2026 1:55:40 · claude-sonnet-5-6

> Planning the grid layout and merging the issue marks.

I'll rebuild the results as cards, keeping `core/` and `data/` untouched, then check it at phone and laptop widths.

All your UI changes are in `cin-checker-ui-v2.zip`, which holds only the four changed files: `index.html`, `src/main.ts`, `src/ui/results.ts` and `src/ui/styles.css`. Extract it over your project.

`core/`, `data/` and the tests are untouched. The build succeeds, all 82 tests pass, and the headless browser showed no sideways scrolling or errors at phone and laptop widths.

**How I read your list**
- **No repeated LLP:** each card shows "Company" or "LLP" once at the top, and LLP cards have no company type field.
- **Unrecognised type:** like the state, an unknown company type now shows "Not recognised (ZZZ)".
- **Blank lines:** "6 checked" is gone. A short "blank lines skipped" note appears only when there are some.
- **Highlights:** errors use a red wavy underline and warnings an amber straight one, so they don't rely on colour. Neighbouring warnings, such as TG and 2013OPC, run together as one highlight.

**The CSV doesn't match the screen yet.** Its wording comes from `core/`, so it still has a "Listed" column and says "Could not be read" for an unknown state. To fix it, I'd need to change `core/describe.ts` and `core/csv.ts`, which only affects labels, not checking. Should I?

> File: [cin-checker-ui-v2.zip](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/c7382a2c-d228-499c-8997-5347223b47e9/contents)

## User:

> 12/31/2026 2:05:36

Two UI fixes only. Return only changed files.
1. In each card, show problems directly under the number, above the details.
2. Merge Ownership into the Company type field, e.g. "Private limited
company · Private". Keep it in the CSV as its own column.

## Assistant:

> 12/31/2026 2:06:00 · claude-sonnet-5-6

Both fixes are in `cin-checker-ui-v3.zip`, with only the two changed files: `src/ui/results.ts` and `src/ui/styles.css`.

- **Problems** now sit directly under the number, above the details.
- **Company type** now reads like "Private limited company · Private". The CSV still has Ownership as its own column.

LLP cards have no company type field, so their "Ownership: Not applicable" is gone from the screen (the CSV keeps it). The build succeeds, all 82 tests pass, and the headless browser showed no sideways scrolling or errors at phone and laptop widths.

> File: [cin-checker-ui-v3.zip](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/c749daa5-c8c6-41f1-a07a-2045305444ee/contents)

## User:

> 12/31/2026 2:15:42

UI is done.
Let's move on to the next step.

## Assistant:

> 12/31/2026 2:16:16 · claude-sonnet-5-6

> Writing the GitHub Pages workflow file.

Next is putting it online, so I'm checking the current GitHub Pages setup for Vite first.

> Preparing the git commands and Pages setup.

Next is putting it online with GitHub Pages. `cin-checker-deploy.zip` adds one file, `.github/workflows/deploy.yml`, which tests, builds and publishes the site on every push to `main`. I rehearsed a clean install, test and build here, but the workflow itself hasn't run on GitHub yet.

1. **Extract** the zip into your project folder.
2. **Export your AI chats** as Markdown into `ai-chats/`, unedited. The repo is public, so anything in them will be visible.
3. **Create an empty public repo** on GitHub called `cin-checker`, with no README.
4. **Turn on Pages:** in the repo, open Settings → Pages and set the source to "GitHub Actions".
5. **Push**, using your GitHub username:
   ```
   git add .
   git commit -m "Add deployment workflow and AI chats"
   git branch -M main
   git remote add origin https://github.com/<your-username>/cin-checker.git
   git push -u origin main
   ```
6. **Check the run** in the Actions tab. When it turns green, the site should be at `https://<your-username>.github.io/cin-checker/`.

Then open the link on your own phone: try the example, paste a long list and export the CSV. If a step fails, paste me the error.

After that come the README and the video. The CSV wording ("Listed", "Could not be read") is also still open, so tell me if you want it matched to the screen before you record.

> File: [cin-checker-deploy.zip](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/c1e33057-f12a-40bb-a4a6-a908839b74ca/contents)

## User:

> 12/31/2026 2:53:04

> File: [cin-check-2026-all.csv](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/21fe3f00-0272-4331-8b41-a61c1ec9cee7/contents)

[![WhatsApp Image 2026-12-31 at 2.51.36 AM.jpeg](https://claude.ai/api/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/abfc2e0b-a486-4c14-8a4e-23d5aee1563b/preview)](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/abfc2e0b-a486-4c14-8a4e-23d5aee1563b/contents)

[![WhatsApp Image 2026-12-31 at 2.51.37 AM.jpeg](https://claude.ai/api/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/f6709ffe-565a-4471-b9c8-a6ee80050deb/preview)](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/f6709ffe-565a-4471-b9c8-a6ee80050deb/contents)

I have deployed it on vercel instead as GitHub Action seems to be having some trouble.
Here is how it looks on my mobile:

## Assistant:

> 12/31/2026 2:53:17 · claude-sonnet-5-6

It's live and it looks right on your phone: nothing is cut off and the cards read well. The CSV's six rows also agree with the screen on statuses, the missing hyphen and the duplicate of line 1.

**Fix before recording**
1. **CSV wording.** Line 3 says "Could not be read" where the screen says "Not recognised (XX)", and the column is still "Listed". It's a label-only change in `core/describe.ts` and `core/csv.ts`.
2. **O and 0 look alike.** In your screenshot, `2013OPC` in the card can easily be read as `20130PC`. In an ID checker that matters, so I'd use a number font with a clearly marked zero.

**Tidy up the repo**
- If you're staying with Vercel, delete `.github/workflows/deploy.yml`, so your public repo doesn't show failed runs:
  ```
  git rm .github/workflows/deploy.yml
  git commit -m "Deploy with Vercel instead of GitHub Pages"
  git push
  ```
- Open the Vercel link in a private window to confirm it loads without signing in.
- Check that `ai-chats/` is in the repo.

Should I make both fixes? After that, I suggest the README (live link, rules, limits and open doubts) and then an outline for your 5-minute video.

## User:

> 12/31/2026 2:54:02

In the CSV only, rename the "Listed" column to "Listing status" and
change "Could not be read" for an unknown state to "Not recognised (XX)",
matching the screen. Update tests. Return only changed files.

## Assistant:

> 12/31/2026 2:54:17 · claude-sonnet-5-6

The CSV now has a "Listing status" column and shows "Not recognised (XX)" for an unknown state. `cin-checker-csv.zip` holds the three changed files: `src/core/csv.ts`, `tests/csv.test.ts` and `docs/test-rules.md`. All 84 tests pass and the build succeeds.

One mismatch is left: for an unknown **company type**, the screen says "Not recognised (ZZZ)" but the CSV still says "Could not be read". You only asked about state, so I left it. Should I match that too?

To publish after extracting:

```
git add .
git commit -m "Match CSV wording to the screen"
git push
```

If Vercel is connected to your GitHub repo, the push will redeploy the site. Otherwise, redeploy it the way you did before.

> File: [cin-checker-csv.zip](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/d3aab855-0933-4d48-af0a-883fe62ead32/contents)

## User:

> 12/31/2026 2:59:01

Draft a README: live link https://cin-checker-rosy.vercel.app, how to
run and test it, code structure, validation rules with sources (mark
unverified ones), and limits. Don't claim anything the code doesn't do.
Return only README.md.

## Assistant:

> 12/31/2026 2:59:38 · claude-sonnet-5-6

I'll check the README against the code as it stands, not from memory.

I've drafted `README.md` with your live link, run and test steps, code structure, validation rules with sources, and limits. I checked its state and company type code tables against the data files.

Check these before you commit it:

- **Unverified items:** state codes `UA`, `BH` and `CG`, the 1850 and OPC-2014 cut-offs, the `000000`, `00000` and listed-FTC rules, and the LLPIN format.
- **Weak sources:** the rest come from company-data sites and guides, not MCA notifications, and the README says so.
- **`ai-chats/`:** it's listed in the code structure, so make sure the folder is in your repo.
- **"My own acceptance cases":** that line about `mine.test.ts` is written in your voice, so change it if you'd word it differently.
- **CSV mismatch:** it's listed as a known gap. If you want it fixed, remove that line afterwards.

Also apply the earlier `cin-checker-csv.zip` and redeploy, so the live site's CSV matches what you'll show in the video.

> File: [README.md](https://claude.ai/api/organizations/b2518081-3f2a-4baa-937a-3b6d0ff547dd/files/b51aadcb-de9a-4513-8357-232205285ce6/contents)

## User:

> 12/31/2026 3:07:51

Check the submission list and see what's left now

## Assistant:

> 12/31/2026 3:08:03 · claude-sonnet-5-6

The live link is working: I loaded it without signing in. The other three deliverables still need something from you.

| Deliverable | Status | What's left |
|---|---|---|
| Live link | **Done** | Redeploy after the CSV update |
| Public GitHub repo | **I haven't seen it** | Push the latest changes, then send me the link |
| AI chats in `ai-chats/` | **Not confirmed** | Export as Markdown, unedited |
| Video (about 5 minutes, 10 at most) | **Not started** | Outline below, then record |

**In this order**
1. Extract `cin-checker-csv.zip`, add the new `README.md`, and delete `.github/workflows/deploy.yml` if it's still there.
2. Run `npm test`. It should show 84 passing.
3. Commit and push, then check that the live CSV says "Listing status".
4. Record the video.
5. Export your chats **last**, so they're complete, including any from other AI tools you used for this project. Then commit and push again.
6. Open the repo and live link in a private window.

**Video outline**

| Time | Show |
|---|---|
| 0:00–0:30 | What the tool does, and who it's for |
| 0:30–2:00 | Demo: example, a highlighted error, filters, CSV, phone view |
| 2:00–3:30 | How you steered the AI: correcting `99999` and `PLN`, writing your own six test cases, fixing the UI after looking at it |
| 3:30–4:30 | Architecture: `core/` separate from `ui/`, data with sources, tests |
| 4:30–5:00 | Limits: format check only, weak sources, what you'd do next |

Give the steering section real time, since it's the largest score (35 points). Say it in your own words, with one or two real moments from the chats on screen.

## User:

> 12/31/2026 3:10:20

https://github.com/Nischoy/cin-checker/tree/main

## Assistant:

> 12/31/2026 3:11:07 · claude-sonnet-5-6

> Deciding whether to fetch the repository anyway.

GitHub doesn't allow that page to be fetched this way, so I'll open the repository with the repo tool.

> Checking the repo's final state before wrapping up.

Checking your repo's tests, build and chat export. Nearly done.

Your repo is in good shape: it's public, and from a fresh clone all 84 tests pass and the build succeeds. It also has the company type CSV fix and a "Design decisions" section in the README, so that known gap is closed.

**Left to do**
1. **Delete the GitHub Pages workflow.** `.github/workflows/deploy.yml` is still there and runs on every push, although you deploy on Vercel.
   ```
   git rm .github/workflows/deploy.yml
   git commit -m "Remove unused Pages workflow"
   git push
   ```
2. **Check the live CSV.** Export the example and confirm the column says "Listing status". Then paste `U72200KA2020ZZZ098765` and check that the CSV says "Not recognised (ZZZ)". I couldn't test the export on the live site from here.
3. **Record the video**, using the outline above.
4. **Export this chat again at the very end.** The file in `ai-chats/` has your messages up to 03:07, so it's missing this repo check.

**One thing to check in `ai-chats/`:** it holds a single chat. The company type fix and the "Design decisions" section weren't done here. If another AI tool or chat helped with those, or with anything else in the project, export that too. If you wrote them yourself, you're fine.

Powered by Claude Exporter (https://www.ai-chat-exporter.net)
