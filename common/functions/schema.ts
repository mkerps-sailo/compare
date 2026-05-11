function isStringFn(value: unknown): boolean {
  return typeof value === 'string';
}

function isNumberFn(value: unknown): boolean {
  return typeof value === 'number' && !Number.isNaN(value);
}

function isBooleanFn(value: unknown): boolean {
  return typeof value === 'boolean';
}

function isObjectFn(value: unknown): boolean {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isArrayFn(value: unknown): boolean {
  return Array.isArray(value);
}

function isNullFn(value: unknown): boolean {
  return value === null;
}

function isUndefinedFn(value: unknown): boolean {
  return typeof value === 'undefined';
}

export function check(value: unknown) {
  return {
    string: isStringFn(value),
    number: isNumberFn(value),
    boolean: isBooleanFn(value),
    object: isObjectFn(value),
    array: isArrayFn(value),
    null: isNullFn(value),
    undefined: isUndefinedFn(value),
  };
}
