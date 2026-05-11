import { TLogTrace, TLogEvent, TLogLegacy } from '@contract-ms-logs';

// ! TRACE CREATE:

type TTraceCreate = Omit<
  TLogTrace,
  | 'id'
  | 'user'
  | 'response'
  | 'status'
  | 'createdAt'
  | 'finishedAt'
  | 'duration'
> &
  Partial<Pick<TLogTrace, 'user'>>;

// ! TRACE UPDATE:

type TTraceUpdate = Pick<TLogTrace, 'hash' | 'response' | 'status'>;

// ! EVENT CREATE:

type TEventCreate = Omit<
  TLogEvent,
  'id' | 'response' | 'createdAt' | 'finishedAt' | 'duration'
>;

// ! EVENT UPDATE:

type TEventUpdate = Pick<TLogEvent, 'hash' | 'trace' | 'response'>;

// ! LEGACY CREATE:

type TLegacyCreate = Omit<
  TLogLegacy,
  | 'id'
  | 'user'
  | 'response'
  | 'code'
  | 'status'
  | 'createdAt'
  | 'finishedAt'
  | 'duration'
> &
  Partial<Pick<TLogLegacy, 'user'>>;

// ! LEGACY UPDATE:

type TLegacyUpdate = Pick<TLogLegacy, 'api' | 'hash' | 'response' | 'code'> &
  Partial<Pick<TLogLegacy, 'user'>>;

// ! LEGACY SEARCH ID:

type TLegacySearchID = Pick<TLogLegacy, 'api' | 'id'>;

// ! LEGACY SEARCH USER:

type TLegacySearchUser = Pick<TLogLegacy, 'api' | 'method' | 'endpoint'> &
  Partial<Pick<TLogLegacy, 'createdAt' | 'code'>> & {
    readonly page?: number;
    readonly user: number;
  };

// ! LEGACY SEARCH TERMS:
type TLegacySearchTerms = Pick<TLogLegacy, 'api'> & { term: string };

interface IContract {
  readonly 'trace-create': TTraceCreate;
  readonly 'trace-update': TTraceUpdate;
  readonly 'event-create': TEventCreate;
  readonly 'event-update': TEventUpdate;
  readonly 'legacy-create': TLegacyCreate;
  readonly 'legacy-update': TLegacyUpdate;
  readonly 'legacy-search-id': TLegacySearchID;
  readonly 'legacy-search-user': TLegacySearchUser;
  readonly 'legacy-search-terms': TLegacySearchTerms;
}

export type TContractMsLogs = IContract;
