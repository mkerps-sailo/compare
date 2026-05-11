import type { ICMDCreate, ICMDUpdate } from './_index';

interface ILegacy extends ICMDCreate, ICMDUpdate {
  readonly search: {
    readonly id: string;
    readonly user: string;
    readonly terms: string;
  };
}

export interface ICMDLogs {
  readonly legacy: ILegacy;
  // readonly trace: ICMDCreate & ICMDUpdate;
  // readonly event: ICMDCreate & ICMDUpdate;
}
