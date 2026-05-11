import { EHttpMethod, EStatus, EGraphQlOperation } from '@common';
import { EApi } from '@contract-ms-logs';

interface IBase {
  readonly id: number;
}

interface IHash {
  readonly hash: string;
}

interface IContent {
  readonly payload: unknown;
  readonly response: unknown;
}

interface IStatus {
  readonly status: EStatus;
}

interface IUser {
  readonly user: number | null;
}

interface IDate {
  readonly createdAt: Date;
  readonly finishedAt: Date | null;
  readonly duration: number | null;
}

interface ILegacy extends IBase, IHash, IContent, IStatus, IUser, IDate {
  readonly api: EApi;
  readonly method: EHttpMethod;
  readonly endpoint: string;
  readonly code: number;
}

interface ITrace extends IBase, IHash, IContent, IStatus, IUser, IDate {
  readonly type: EGraphQlOperation;
  readonly operation: string;
}

interface IEvent extends IBase, IHash, IContent, IDate {
  readonly trace: string;
  readonly service: string;
}

export type TLogLegacy = ILegacy;
export type TLogTrace = ITrace;
export type TLogEvent = IEvent;

export interface ILogScheme {
  readonly legacy: ILegacy;
  readonly trace: ITrace;
  readonly event: IEvent;
}
