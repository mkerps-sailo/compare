export interface IApiResponse<T> {
  readonly code: number;
  readonly data?: T;
  // readonly error?: IError;
  readonly meta?: IMeta;
}

interface IMeta {
  readonly pages: number;
  readonly current: number;
  readonly items: number;
}

// interface IPage {
//   readonly total: number;
//   readonly current: number;
// }

// interface IItem {
//   readonly total: number;
//   readonly current: number;
// }

// interface IError {
//   readonly code: number;
//   readonly message: string;
// }
