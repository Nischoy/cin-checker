# What each test checks (51 tests)

## cin.test.ts

- CIN structure: a well-formed CIN is valid and every segment is decoded
- CIN structure: length must be 21, and the message counts what is missing
- CIN structure: a space inside is an error at its position, not silently removed
- CIN structure: character 1 must be L or U
- CIN structure: industry code must be 5 digits, with an O-for-0 hint
- CIN structure: industry code 99999 is accepted (real example: Cineyug Entertainment)
- CIN structure: industry code 00000 is a warning
- CIN structure: registration number must be 6 digits and not 000000
- CIN structure: all segment errors are reported together and readable parts still decode
- CIN state codes: an unknown state code is invalid and worded \"not ... recognises\"
- CIN state codes: older or alternate code %s is a warning
- CIN state codes: current code %s raises nothing
- CIN state codes: 2026 code %s with an earlier year is a warning, not an error
- CIN year: year must be 4 digits
- CIN year: 1850 is the earliest year allowed
- CIN year: a future year is invalid
- CIN year: the current year follows the clock in India, not a fixed number
- CIN company type: type %s maps to ownership %s
- CIN company type: unknown type %s is invalid and worded \"not ... recognises\"
- CIN company type: type LLP points the user to the LLPIN
- CIN cross-field: OPC before 2014 is a warning
- CIN cross-field: listed (L) with FTC is a warning

## csv.test.ts

- CSV export: has a header and one row for each result given
- CSV export: the listing column is headed \"Listing status\", as on screen
- CSV export: an unknown state reads \"Not recognised (XX)\", as on screen
- CSV export: pasted text that looks like a formula is neutralised
- CSV export: a duplicate row carries the first line number

## data.test.ts

- data/: every code carries a source URL or \"unverified\"
- data/: every variant points to a real current code

## input.test.ts

- input handling: spaces, tabs and zero-width characters at the ends are trimmed, letters uppercased
- input handling: look-alike non-ASCII letters are not converted into valid ones
- input handling: blank lines are skipped and original line numbers are kept (any newline style)
- input handling: empty input gives an empty report
- input handling: text that is neither a CIN nor an LLPIN says so
- input handling: a CIN cut short still gets the length error, not \"unrecognised\"
- input handling: a repeat is marked with the first line, including hyphenless LLPIN repeats
- limits: a line over ${MAX_LINE_LENGTH} characters is rejected and truncated
- limits: only the first ${MAX_ENTRIES} non-blank lines are checked, and the rest are counted

## llpin.test.ts

- LLPIN: 3 letters, hyphen, 4 digits is valid
- LLPIN: a missing hyphen is a warning and the corrected form is returned
- LLPIN: listed is \"Not applicable\"; state and year are \"Not encoded in LLPIN\"
- LLPIN: there is no upper limit on the letters
- LLPIN: sequence 0000 is invalid
- LLPIN: wrong separator in \"%s\" is invalid
- LLPIN: wrong shape \"%s\" is invalid

## mine.test.ts

- my cases: 1. listed public company from 1863 is valid
- my cases: 2. unlisted Nidhi company in Kerala is valid
- my cases: 3. lower case with surrounding spaces gives the same result as case 1
- my cases: 4. OPC in 2013 is a warning
- my cases: 5. OPC in 2014 is valid with no warning
- my cases: 6. year 1849 is invalid, with the error on the year
