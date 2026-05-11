export interface IOption<T = string> {
  readonly value: T;
  readonly label: string;
  readonly disabled: boolean;
}
