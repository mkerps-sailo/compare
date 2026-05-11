import { IOption } from './option';

export interface IOptionExtended<T = string> extends IOption<T> {
  readonly id: number;
}
