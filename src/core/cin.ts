import { COMPANY_TYPES } from './data/companyTypes';
import { STATE_CODES } from './data/states';
import { badCharacter, error, warning } from './issues';
import type { Decoded, Field, Issue } from './types';

const known = <T>(value: T): Field<T> => ({ kind: 'value', value });
const unreadable = { kind: 'unreadable' } as const;

const OLDEST_YEAR = 1850;
const OPC_FROM = 2014;

/** Hint for letter/digit mix-ups in a segment that must be digits. */
function digitHint(part: string): string {
  const swapped = part.replace(/O/g, '0').replace(/[IL]/g, '1');
  return swapped !== part && /^\d+$/.test(swapped) ? ` Did you mean ${swapped}?` : '';
}

export function checkCin(value: string, currentYear: number): { issues: Issue[]; decoded: Decoded | null } {
  const bad = badCharacter(value, /[^A-Z0-9]+/);
  // With junk or the wrong length, positions shift, so segment checks would mislead.
  if (bad) return { issues: [bad], decoded: null };
  if (value.length !== 21) {
    const diff = value.length - 21;
    const n = Math.abs(diff);
    return {
      issues: [error('CIN_LENGTH', 0, value.length,
        `A CIN has 21 characters; this has ${value.length}.`,
        `${diff < 0 ? 'Add the' : 'Remove the'} ${n} ${diff < 0 ? 'missing' : 'extra'} character${n === 1 ? '' : 's'}; compare with the certificate of incorporation.`)],
      decoded: null,
    };
  }

  const issues: Issue[] = [];
  const listing = value.slice(0, 1);
  const nic = value.slice(1, 6);
  const state = value.slice(6, 8);
  const yearText = value.slice(8, 12);
  const type = value.slice(12, 15);
  const reg = value.slice(15, 21);

  if (listing !== 'L' && listing !== 'U') {
    issues.push(error('CIN_LISTING', 0, 1,
      `Character 1 is "${listing}"; it must be L (listed) or U (unlisted).`,
      'Replace it with L or U.'));
  }

  const nicOk = /^\d{5}$/.test(nic);
  if (!nicOk) {
    issues.push(error('CIN_NIC', 1, 6,
      `Characters 2–6 (industry code) are "${nic}"; they must be 5 digits.`,
      `Enter the 5-digit industry code.${digitHint(nic)}`));
  } else if (nic === '00000') {
    issues.push(warning('CIN_NIC_ZERO', 1, 6,
      'Characters 2–6 (industry code) are 00000.',
      'Check the industry code against the MCA record.'));
  }

  const stateInfo = STATE_CODES[state];
  if (!stateInfo) {
    issues.push(error('CIN_STATE_UNKNOWN', 6, 8,
      `Characters 7–8: "${state}" is not a state code this tool recognises.`,
      'Check the two letters against the certificate, for example MH, DL or KA.'));
  } else if (stateInfo.variantOf) {
    issues.push(warning('CIN_STATE_VARIANT', 6, 8,
      `Characters 7–8: "${state}" is an older or alternate code for ${stateInfo.name} (usual code ${stateInfo.variantOf}).`,
      'Keep it if the certificate shows it; confirm on the MCA portal.'));
  }

  const year = /^\d{4}$/.test(yearText) ? Number(yearText) : null;
  let yearOk = false;
  if (year === null) {
    issues.push(error('CIN_YEAR_FORMAT', 8, 12,
      `Characters 9–12 (year) are "${yearText}"; they must be 4 digits.`,
      `Enter the year of incorporation.${digitHint(yearText)}`));
  } else if (year < OLDEST_YEAR) {
    issues.push(error('CIN_YEAR_EARLY', 8, 12,
      `Characters 9–12: ${year} is before ${OLDEST_YEAR}, when company registration began in India.`,
      'Enter the year of incorporation from the certificate.'));
  } else if (year > currentYear) {
    issues.push(error('CIN_YEAR_FUTURE', 8, 12,
      `Characters 9–12: ${year} is in the future.`,
      `Enter a year up to ${currentYear}.`));
  } else {
    yearOk = true;
  }

  if (stateInfo?.since && year !== null && yearOk && year < stateInfo.since) {
    issues.push(warning('CIN_STATE_NEWER_THAN_YEAR', 6, 12,
      `Code ${state} dates from ${stateInfo.since}, but the year is ${year}.`,
      'Confirm both on the MCA portal.'));
  }

  const typeInfo = COMPANY_TYPES[type];
  if (!typeInfo) {
    issues.push(error('CIN_TYPE_UNKNOWN', 12, 15,
      `Characters 13–15: "${type}" is not a company type code this tool recognises.`,
      type === 'LLP'
        ? 'LLPs have an LLPIN (like AAB-1234), not a CIN. Enter the LLPIN instead.'
        : 'Check the three letters, for example PTC (private) or PLC (public).'));
  }

  const regOk = /^\d{6}$/.test(reg) && reg !== '000000';
  if (!regOk) {
    issues.push(error('CIN_REG_NUMBER', 15, 21,
      `Characters 16–21 (registration number) are "${reg}"; they must be 6 digits, not all zero.`,
      `Enter the 6-digit number, keeping leading zeros.${digitHint(reg)}`));
  }

  if (type === 'OPC' && year !== null && yearOk && year < OPC_FROM) {
    issues.push(warning('CIN_OPC_BEFORE_2014', 8, 15,
      `One Person Companies began in ${OPC_FROM}, but the year is ${year}.`,
      'This can happen if an older company converted. Confirm on the MCA portal.'));
  }
  if (type === 'FTC' && listing === 'L') {
    issues.push(warning('CIN_FTC_LISTED', 0, 15,
      'Marked listed (L) but the type is FTC, a private foreign subsidiary.',
      'Confirm the first letter and the type on the MCA portal.'));
  }

  return {
    issues,
    decoded: {
      listed: listing === 'L' || listing === 'U' ? known(listing === 'L') : unreadable,
      nicCode: nicOk ? known(nic) : unreadable,
      stateCode: stateInfo ? known(state) : unreadable,
      stateName: stateInfo ? known(stateInfo.name) : unreadable,
      year: year !== null && yearOk ? known(year) : unreadable,
      typeCode: typeInfo ? known(type) : unreadable,
      typeLabel: typeInfo ? known(typeInfo.label) : unreadable,
      ownership: typeInfo ? known(typeInfo.ownership) : unreadable,
      regNumber: regOk ? known(reg) : unreadable,
    },
  };
}
