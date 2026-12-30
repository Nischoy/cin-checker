export type Status = 'invalid' | 'warning' | 'valid';
export type EntityKind = 'company' | 'llp' | 'unknown';
export type Ownership = 'public' | 'private' | 'not-specified' | 'not-applicable';

export type Field<T> =
  | { kind: 'value'; value: T }
  | { kind: 'not-applicable' }
  | { kind: 'not-encoded' }
  | { kind: 'unreadable' };

export type IssueCode =
  | 'LINE_TOO_LONG'
  | 'UNRECOGNISED_FORMAT'
  | 'BAD_CHARACTER'
  | 'CIN_LENGTH'
  | 'CIN_LISTING'
  | 'CIN_NIC'
  | 'CIN_NIC_ZERO'
  | 'CIN_STATE_UNKNOWN'
  | 'CIN_STATE_VARIANT'
  | 'CIN_STATE_NEWER_THAN_YEAR'
  | 'CIN_YEAR_FORMAT'
  | 'CIN_YEAR_EARLY'
  | 'CIN_YEAR_FUTURE'
  | 'CIN_TYPE_UNKNOWN'
  | 'CIN_REG_NUMBER'
  | 'CIN_OPC_BEFORE_2014'
  | 'CIN_FTC_LISTED'
  | 'LLPIN_NO_HYPHEN'
  | 'LLPIN_FORMAT'
  | 'LLPIN_SEQUENCE_ZERO';

export interface Issue {
  severity: 'error' | 'warning';
  code: IssueCode;
  /** 0-based position in `value`. */
  start: number;
  /** Exclusive. */
  end: number;
  problem: string;
  fix: string;
}

export interface Decoded {
  listed: Field<boolean>;
  nicCode: Field<string>;
  stateCode: Field<string>;
  stateName: Field<string>;
  year: Field<number>;
  typeCode: Field<string>;
  typeLabel: Field<string>;
  ownership: Field<Ownership>;
  regNumber: Field<string>;
}

export interface CheckResult {
  /** 1-based line number in the pasted text, counting blank lines. */
  line: number;
  raw: string;
  /** Trimmed and uppercased. */
  value: string;
  /** Hyphenated LLPIN when the input lacked the hyphen, otherwise null. */
  corrected: string | null;
  kind: EntityKind;
  status: Status;
  issues: Issue[];
  decoded: Decoded | null;
  /** Line number of the first identical entry, if this one repeats it. */
  duplicateOf: number | null;
}

export interface Report {
  results: CheckResult[];
  blankLines: number;
  /** Non-blank lines beyond the limit that were not checked. */
  skippedOverLimit: number;
  /** First line number that was not checked, or null. */
  firstSkippedLine: number | null;
}
