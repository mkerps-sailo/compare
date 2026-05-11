import type { TMicroserviceActions } from '@contracts';
import type { AuthCompanies, AuthValidation } from './interfaces/_index';

export interface MsAuth extends TMicroserviceActions {
  readonly companies: AuthCompanies;
  readonly validation: AuthValidation;
}
