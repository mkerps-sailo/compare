import { TContract } from '@contract-ms-legacy';

interface IElement {
  readonly id: number;
  readonly rs: string;
  readonly cuit: string;
}

export type TResultCompradorByRazonSocial = IElement[];

export type TContractCompradorByRazonSocial = TContract<
  TResultCompradorByRazonSocial,
  {
    readonly razonSocial: string;
    readonly page: number;
  }
>;
