// * Common.
import type { TApi } from '@common';

// * Microservices.
import type { MsAuth } from './auth/_index';
import type { MsLogs } from './logs/_index';
import type { MsCommercial } from './commercial/_index';
import type { MsIntegrations } from './integrations/_index';

interface IContractSend<C, R> {
  readonly content: C;
  readonly response: TApi<R>;
}

export type TContractEmit<C> = C;
export type TContractSend<C, R> = IContractSend<C, R>;

// Un conjunto de acciones, cada una es un IContract
export type TEntityActions = Record<
  string,
  TContractEmit<unknown> | TContractSend<unknown, unknown>
>;

// Un microservicio puede tener múltiples entidades, cada una con sus acciones
export type TMicroserviceActions = Record<string, TEntityActions>;

// * Auth.
export type TContractAuth = MsAuth;
export type TContractAuthCompanies = MsAuth['companies'];
export type TContractAuthValidation = MsAuth['validation'];
export type TContractAuthIdentity = MsAuth['identity'];

// * CPE.

// * Logs.
export type TContractLogs = MsLogs;
export type TContractLogsLegacy = MsLogs['legacy'];

// * Commercial.
export type TContractCommercial = MsCommercial;
export type TContractCommercialContracts = MsCommercial['contracts'];

// * Integrations.
export type TContractIntegrations = MsIntegrations;
export type TContractIntegrationsEmail = MsIntegrations['email'];
