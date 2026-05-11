// * Common.
export type TMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

// * Logs.
export type TLogsLegacyStatus = 'PENDING' | 'SUCCESS' | 'ERROR' | 'TIMEOUT';
export type TLogsLegacyAPI = 'LEGACY_PANEL' | 'LEGACY_DESCARGAS';

// * Commercial.
export type TCommercialContractStatus =
  | 'OPEN'
  | 'CLOSED'
  | 'EXPIRED'
  | 'VOIDED';
export type TCommercialContractPriority =
  | 'HIGHEST'
  | 'HIGH'
  | 'MEDIUM'
  | 'LOW'
  | 'LOWEST';
