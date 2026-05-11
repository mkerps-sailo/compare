interface ICreate {
  readonly create: string;
}

interface IUpdate {
  readonly update: string;
}

interface ILegacy extends ICreate, IUpdate {
  readonly search: {
    readonly id: string;
    readonly user: string;
    readonly terms: string;
  };
}

interface ILogs {
  readonly legacy: ILegacy;
  readonly trace: ICreate & IUpdate;
  readonly event: ICreate & IUpdate;
}

export interface ICMDS {
  readonly logs: ILogs;
}
