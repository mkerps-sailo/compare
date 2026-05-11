import type { TMicroserviceActions } from '@contracts';
import type { CommercialContracts } from './interfaces/_index';

export interface MsCommercial extends TMicroserviceActions {
  readonly contracts: CommercialContracts;
}
