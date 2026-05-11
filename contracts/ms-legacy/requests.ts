import type { TContractCompradorByRazonSocial } from '@contract-ms-legacy';

export interface IRequests {
  readonly 'comprador-by-razon-social': TContractCompradorByRazonSocial;

  // readonly 'otro-endpoint-sin-parametros': IRequestContract<SomeOtherResultType>;

  // readonly 'endpoint-con-body': IRequestContract<
  //   SomeResult,
  //   undefined,
  //   { readonly somePayload: string }
  // >;
}
