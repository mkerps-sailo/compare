export interface IJobEmailPdf {
  /** GMAIL_MESSAGE_ID */
  readonly id: number;
  readonly gmail: {
    readonly messageId: string;
  };
  readonly entity: {
    readonly id: number;
    readonly rs: string;
    readonly cuit: string;
  };
  readonly auth: {
    readonly email: string;
    readonly key: string;
    readonly scopes: string[];
    readonly domain: string;
    readonly local: string;
  };
}
