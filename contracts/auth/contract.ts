import type { TMicroserviceActions } from '@contracts';
import type {
  AuthCompanies,
  AuthIdentity,
  AuthValidation,
} from './interfaces/_index';

export interface MsAuth extends TMicroserviceActions {
  readonly companies: AuthCompanies;
  readonly validation: AuthValidation;
  readonly identity: AuthIdentity;
}
