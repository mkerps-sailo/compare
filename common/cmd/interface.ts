import type {
  ICMDAuth,
  ICMDCommercial,
  ICMDIntegrations,
  ICMDLogs,
} from './interfaces/_index';

export interface ICMDS {
  readonly auth: ICMDAuth;
  readonly logs: ICMDLogs;
  readonly integrations: ICMDIntegrations;
  readonly commercial: ICMDCommercial;
}
