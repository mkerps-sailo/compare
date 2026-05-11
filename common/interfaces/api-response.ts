export interface IApiResponse<T> {
  readonly data: T;
  readonly error?: {
    readonly message: string;
  };
  readonly meta?: {
    readonly total: number;
  };
}
