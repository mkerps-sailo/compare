import type { TContractSend, TEntityActions } from '@contracts';
import type { SchemeAuthKey } from '../schema';

// ! CREATE KEY:

interface IKey {
  readonly key: string | string[];
  readonly signature: string | string[];
  readonly timestamp: string | string[];
}

type TCreateKey = TContractSend<number, Pick<SchemeAuthKey, 'key' | 'secret'>>;

// ! GENERATE SIGNATURE:

interface ISignature {
  readonly signature: string;
  readonly timestamp: number;
}

type TGenerateSignature = TContractSend<string, ISignature>;

// ! VALIDATE KEY:

type TValidationKey = TContractSend<IKey, number>;

// ! VALIDATE AUTHORIZATION:

type TValidationAuthorization = TContractSend<string | string[], boolean>;

// ! VALIDATE LEGACY:

type TValidationLegacy = TContractSend<string | string[], boolean>;

// ! INTERFACE.

interface IValidation extends TEntityActions {
  readonly 'create-key': TCreateKey;
  readonly 'generate-signature': TGenerateSignature;
  readonly 'validate-key': TValidationKey;
  readonly 'validate-authorization': TValidationAuthorization;
  readonly 'validate-legacy': TValidationLegacy;
}

// ! TYPE.

export type AuthValidation = IValidation;
