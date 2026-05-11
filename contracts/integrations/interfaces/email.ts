import type { TContractEmit, TEntityActions } from '@contracts';

interface INotification {
  readonly email: string;
  readonly history: number;
}

// ! NOTIFICATION:
type TEmailNotification = TContractEmit<INotification>;

// ! INTERFACES.

interface IEmail extends TEntityActions {
  readonly notification: TEmailNotification;
}

// ! TYPE.

export type IntegrationsEmail = IEmail;
