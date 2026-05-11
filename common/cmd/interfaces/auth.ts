interface ICompanies {
  readonly search: {
    readonly one: string;
    readonly all: string;
  };
}

interface IValidate {
  readonly create: string;
  readonly generate: string;
  readonly key: string;
  readonly authorization: string;
  readonly legacy: string;
}

export interface ICMDAuth {
  readonly companies: ICompanies;
  readonly validate: IValidate;
}
