import type { IApiResponse } from '@contract-ms-legacy';

export type TContract<TResponse, TQueryParams = unknown, TBody = unknown> = {
  readonly response: IApiResponse<TResponse>;
  readonly params?: {
    readonly queryParams?: TQueryParams;
    readonly body?: TBody;
  };
};
