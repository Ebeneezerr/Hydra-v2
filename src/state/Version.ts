export type Version = number & { readonly __brand: 'Version' };

export const createVersion = (num: number): Version => {
  if (!Number.isInteger(num) || num < 0) {
    throw new Error(`Version must be non-negative integer, got ${num}`);
  }
  return num as Version;
};

export const INITIAL_VERSION = createVersion(0);
