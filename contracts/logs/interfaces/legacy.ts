// * Contracts
import type {
  TContractEmit,
  TContractSend,
  TLogsLegacyAPI,
  TEntityActions,
  TMethod,
} from '@contracts';

// ! CREATE:

type TLegacyCreate = TContractEmit<{
  readonly api: TLogsLegacyAPI;
  readonly hash: string;
  readonly user?: number;
  readonly method: TMethod;
  readonly endpoint: string;
  readonly payload: unknown;
}>;

// ! UPDATE:

type TLegacyUpdate = TContractEmit<{
  readonly api: TLogsLegacyAPI;
  readonly hash: string;
  readonly response: unknown;
  readonly code: number;
  readonly user?: number;
}>;

// ! SEARCH ID:

type TLegacySearchID = TContractSend<
  {
    readonly id: number;
    readonly api: TLogsLegacyAPI;
  },
  {
    readonly id: number;
  } | null
>;

// ! SEARCH USER:

type TLegacySearchUser = TContractSend<
  {
    readonly api: TLogsLegacyAPI;
    readonly method: TMethod;
    readonly endpoint: string;
    readonly createdAt: Date;
    readonly code: number;
  },
  null
  // {} | null
>;

// ! SEARCH TERMS:

type TLegacySearchTerms = TContractSend<
  {
    readonly api: TLogsLegacyAPI;
  },
  null
  // {} | null
>;

// ! INTERFACE.

interface ILegacy extends TEntityActions {
  readonly create: TLegacyCreate;
  readonly update: TLegacyUpdate;
  readonly 'search-id': TLegacySearchID;
  readonly 'search-user': TLegacySearchUser;
  readonly 'search-terms': TLegacySearchTerms;
}

// ! TYPE.

export type LogsLegacy = ILegacy;
