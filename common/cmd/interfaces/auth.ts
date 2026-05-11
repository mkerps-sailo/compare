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

interface IIdentity {
  readonly search: {
    readonly one: string;
    readonly list: string;
  };
}

export interface ICMDAuth {
  readonly companies: ICompanies;
  readonly validate: IValidate;
  readonly identity: IIdentity;
}
