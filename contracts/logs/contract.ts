import type { TMicroserviceActions } from '@contracts';

import type { LogsLegacy } from './interfaces/_index';

export interface MsLogs extends TMicroserviceActions {
  readonly legacy: LogsLegacy;
}
