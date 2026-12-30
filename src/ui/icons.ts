import type { Status } from '../core/types';

/** Always shown next to the status word, never on its own. */
export const STATUS_ICON: Record<Status, string> = { invalid: '✕', warning: '!', valid: '✓' };
