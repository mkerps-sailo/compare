interface IEmail {
  readonly notification: string;
  // readonly search: string;
  // readonly active: string;
}

export interface ICMDIntegrations {
  readonly email: IEmail;
}
