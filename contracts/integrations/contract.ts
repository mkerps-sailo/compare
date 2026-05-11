import type { TMicroserviceActions } from '@contracts';
import type { IntegrationsEmail } from './interfaces/_index';

export interface MsIntegrations extends TMicroserviceActions {
  readonly email: IntegrationsEmail;
}
