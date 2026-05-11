import { IPagination } from '@common';
import type { TContractSend, TEntityActions } from '@contracts';

// ! SEARCH ONE:

interface IIdentitySearchOneContent {
  readonly taxId: string;
}

interface IIdentitySearchOneResponse {
  readonly id: number;
  readonly taxId: string;
  readonly legalName: string;
}

type TIdentitySearchOne = TContractSend<
  IIdentitySearchOneContent,
  IIdentitySearchOneResponse | null
>;

// ! SEARCH LIST:

interface IIdentitySearchListContent extends IPagination {
  readonly legalName: string;
}

interface IIdentitySearchListResponse {
  readonly id: number;
  readonly taxId: string;
  readonly legalName: string;
}

type TIdentitySearchList = TContractSend<
  IIdentitySearchListContent,
  IIdentitySearchListResponse[]
>;

// ! INTERFACES.

interface IIdentity extends TEntityActions {
  readonly 'search-one': TIdentitySearchOne;
  readonly 'search-list': TIdentitySearchList;
}

// ! TYPE.

export type AuthIdentity = IIdentity;
