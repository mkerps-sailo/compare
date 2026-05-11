import type { ICMDCreate } from './_index';

interface IContracts extends ICMDCreate {
  readonly search: {
    readonly one: string;
    readonly list: string;
    readonly reference: string;
    readonly all: string;
  };
  readonly change: {
    readonly limit: string;
    readonly balance: string;
  };
}

export interface ICMDCommercial {
  readonly contracts: IContracts;
}
