import type { Ownership } from '../types';
import { CORPBIZ, PLN_EXAMPLE } from './sources';

export interface CompanyType {
  label: string;
  ownership: Ownership;
  /** Source for the code and label. Ownership for GOI, SGC and NPL is deliberately not guessed. */
  source: string;
}

const t = (label: string, ownership: Ownership, source = CORPBIZ): CompanyType => ({ label, ownership, source });

export const COMPANY_TYPES: Readonly<Record<string, CompanyType>> = {
  PTC: t('Private limited company', 'private'),
  PLC: t('Public limited company', 'public'),
  OPC: t('One Person Company', 'private'),
  FTC: t('Subsidiary of a foreign company', 'private'),
  NPL: t('Section 8 (non-profit) company', 'not-specified'),
  GOI: t('Central government company', 'not-specified'),
  SGC: t('State government company', 'not-specified'),
  ULL: t('Unlimited public company', 'public'),
  ULT: t('Unlimited private company', 'private'),
  GAP: t('General association (public)', 'public'),
  GAT: t('General association (private)', 'private'),
  // Sources disagree: corpbiz says financial lease company, falconebiz says foreign subsidiary (public).
  FLC: t('Financial lease company (public)', 'public'),
  PLN: t('Nidhi company (public)', 'public', PLN_EXAMPLE),
};
