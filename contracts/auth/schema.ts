interface ICompany {
  readonly id: number;
  readonly cuit: string;
  readonly rs: string;
}

interface IKey {
  readonly id: number;
  readonly key: string;
  readonly secret: string;
  readonly company: number;
  readonly active: boolean;
}

interface IAuth {
  readonly company: ICompany;
  readonly key: IKey;
}

// ! SUB-SCHEMAS:
export type SchemeAuthCompany = ICompany;
export type SchemeAuthKey = IKey;

// ! SCHEMA.
export type SchemaAuth = IAuth;
