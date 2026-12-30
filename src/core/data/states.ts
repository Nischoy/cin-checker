import { FALCON, UNVERIFIED } from './sources';

export interface StateCode {
  name: string;
  /** Set for older or alternate spellings: the code is accepted with a warning. */
  variantOf?: string;
  /** Registrar offices created in 2026: warn if the incorporation year is earlier. */
  since?: number;
  source: string;
}

const s = (name: string, extra: Partial<StateCode> = {}): StateCode => ({ name, source: FALCON, ...extra });

export const STATE_CODES: Readonly<Record<string, StateCode>> = {
  AN: s('Andaman and Nicobar Islands'),
  AP: s('Andhra Pradesh'),
  AR: s('Arunachal Pradesh'),
  AS: s('Assam'),
  BR: s('Bihar'),
  BH: s('Bihar', { variantOf: 'BR', source: UNVERIFIED }),
  CH: s('Chandigarh'),
  CT: s('Chhattisgarh'),
  CG: s('Chhattisgarh', { variantOf: 'CT', source: UNVERIFIED }),
  DN: s('Dadra and Nagar Haveli'),
  DD: s('Daman and Diu'),
  DL: s('Delhi'),
  DC: s('Delhi', { since: 2026 }),
  GA: s('Goa'),
  GJ: s('Gujarat'),
  HR: s('Haryana'),
  HP: s('Himachal Pradesh'),
  JK: s('Jammu and Kashmir'),
  JH: s('Jharkhand'),
  KA: s('Karnataka'),
  KL: s('Kerala'),
  LH: s('Ladakh'),
  LD: s('Lakshadweep'),
  MP: s('Madhya Pradesh'),
  MH: s('Maharashtra'),
  PN: s('Maharashtra'),
  MR: s('Maharashtra', { since: 2026 }),
  ME: s('Maharashtra', { since: 2026 }),
  MN: s('Manipur'),
  ML: s('Meghalaya'),
  MZ: s('Mizoram'),
  NL: s('Nagaland'),
  OD: s('Odisha'),
  OR: s('Odisha', { variantOf: 'OD' }),
  PY: s('Puducherry'),
  PB: s('Punjab'),
  RJ: s('Rajasthan'),
  SK: s('Sikkim'),
  TN: s('Tamil Nadu'),
  TZ: s('Tamil Nadu'),
  TS: s('Telangana'),
  TG: s('Telangana', { variantOf: 'TS' }),
  TR: s('Tripura'),
  UP: s('Uttar Pradesh'),
  UW: s('Uttar Pradesh', { since: 2026 }),
  UT: s('Uttarakhand'),
  UR: s('Uttarakhand', { variantOf: 'UT' }),
  UA: s('Uttarakhand', { variantOf: 'UT', source: UNVERIFIED }),
  WB: s('West Bengal'),
  WR: s('West Bengal', { since: 2026 }),
};
