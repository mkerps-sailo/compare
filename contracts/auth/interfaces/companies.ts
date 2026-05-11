import type { TContractSend, TEntityActions } from '@contracts';
import type { SchemeAuthCompany } from '../schema';

// ! SEARCH ONE:
type TCompaniesSearchOne = TContractSend<string, SchemeAuthCompany>;

// ! SEARCH ALL:

type TCompaniesSearchAll = TContractSend<
  string[],
  Record<string, SchemeAuthCompany>
>;

// ! INTERFACES.

interface ICompanies extends TEntityActions {
  readonly 'search-one': TCompaniesSearchOne;
  readonly 'search-all': TCompaniesSearchAll;
}

// ! TYPE.

export type AuthCompanies = ICompanies;
