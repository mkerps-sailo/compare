import type { IPagination } from '@common';
import type {
  TCommercialContractPriority,
  TCommercialContractStatus,
  TContractSend,
  TEntityActions,
} from '@contracts';

// ! CREATE

interface IContractCreateContent {
  readonly reference: number;
  readonly company: number;
  readonly client: string;
  readonly broker: string;
  readonly destination: string;
  readonly code: number;
  readonly limit: number;
  readonly volume: number;
  readonly price: number;
  readonly start: Date;
  readonly end: Date;
  readonly status?: TCommercialContractStatus;
  readonly priority?: TCommercialContractPriority;
}

interface IContractCreateResponse {
  readonly id: number;
}

type TContractCreate = TContractSend<
  IContractCreateContent,
  IContractCreateResponse
>;

// ! SEARCH ONE:

interface IContractSearchOneContent {
  readonly company: string;
  readonly reference: number;
}

interface IContractSearchOneResponse {
  readonly client: string;
  readonly broker: string;
  readonly destination: string;
  readonly code: number;
  readonly limit: number;
  readonly balance: number;
  readonly volume: number;
  readonly price: number;
  readonly start: Date;
  readonly end: Date;
  readonly priority: TCommercialContractPriority;
  readonly status: TCommercialContractStatus;
}

type TContractSearchOne = TContractSend<
  IContractSearchOneContent,
  IContractSearchOneResponse | null
>;

// ! SEARCH ALL (CLIENT - STATUS - PRODUCT):

interface IContractSearchAllContent extends IPagination {
  readonly company: number;
  readonly client?: string;
  readonly status?: TCommercialContractStatus;
  readonly code?: number;
}

interface IContractSearchAllResponse {
  readonly reference: number;
  readonly broker: string;
  readonly destination: string;
  readonly limit: number;
  readonly balance: number;
  readonly volume: number;
  readonly price: number;
  readonly start: Date;
  readonly end: Date;
  readonly priority: TCommercialContractPriority;
  readonly client?: string;
  readonly status?: TCommercialContractStatus;
  readonly code?: number;
}

type TContractSearchAll = TContractSend<
  IContractSearchAllContent,
  IContractSearchAllResponse[]
>;

// ! SEARCH LIST (CLIENT - PRODUCT):

interface IContractSearchListContent extends IPagination {
  readonly company: string;
  readonly client: string;
  readonly broker: string;
  readonly code: number;
}

interface IContractSearchListResponse {
  readonly reference: number;
  readonly balance: number;
  readonly end: Date;
  readonly volume: number;
}

type TContractSearchList = TContractSend<
  IContractSearchListContent,
  IContractSearchListResponse[]
>;

// ! SEARCH REFERENCE:

interface IContractSearchReferenceContent {
  readonly reference: number;
  readonly company: number;
}

interface IContractSearchReferenceResponse {
  readonly client: string;
  readonly broker: string;
  readonly destination: string; // Revisar.
  readonly code: number;
  readonly start: Date;
  readonly end: Date;
  readonly priority: TCommercialContractPriority;
  readonly volume: number;
  readonly price: number;
  readonly limit: number;
  readonly balance: number;
  readonly status: TCommercialContractStatus;
}

type TContractSearchReference = TContractSend<
  IContractSearchReferenceContent,
  IContractSearchReferenceResponse | null
>;

// ! CHANGE LIMIT:

interface IContractChangeLimitContent {
  readonly reference: number;
  readonly company: number;
  readonly limit: number;
}

interface IContractChangeLimitResponse {
  readonly balance: number;
  readonly status: TCommercialContractStatus;
}

type TContractChangeLimit = TContractSend<
  IContractChangeLimitContent,
  IContractChangeLimitResponse
>;

// ! CHANGE BALANCE:

interface IContractChangeBalanceContent {
  readonly reference: number;
  readonly company: number | string;
  readonly balance: number;
}

interface IContractChangeBalanceResponse {
  readonly status: TCommercialContractStatus;
}

type TContractChangeBalance = TContractSend<
  IContractChangeBalanceContent,
  IContractChangeBalanceResponse
>;

// ! INTERFACES.

interface IContract extends TEntityActions {
  readonly create: TContractCreate;
  readonly 'search-one': TContractSearchOne;
  readonly 'search-list': TContractSearchList;
  readonly 'search-reference': TContractSearchReference;
  readonly 'search-all': TContractSearchAll;
  readonly 'change-limit': TContractChangeLimit;
  readonly 'change-balance': TContractChangeBalance;
}

// ! TYPE.

export type CommercialContracts = IContract;
