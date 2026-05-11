interface IError {
  readonly code: number;
  readonly message: string | string[] | Record<string, string[]>;
}

interface IMeta {
  readonly total: number;
}

/** Respuesta exitosa: contiene `data` (obligatorio) y opcionalmente `meta`. */
interface IApiSuccessResponse<T> {
  readonly success: true;
  readonly data: T;
}

interface IApiSuccessResponseWithMeta<T> extends IApiSuccessResponse<T> {
  readonly meta: IMeta;
}

/** Respuesta fallida: contiene `error` obligatorio. */
interface IApiErrorResponse {
  readonly success: false;
  readonly error: IError;
}

export type TApiSuccessResponse<T> =
  | IApiSuccessResponse<T>
  | IApiSuccessResponseWithMeta<T>;

export type TApiErrorResponse = IApiErrorResponse;

/** Tipo discriminado: solo puede ser éxito o error, nunca ambos. */
export type TApi<T = unknown> = TApiSuccessResponse<T> | TApiErrorResponse;
