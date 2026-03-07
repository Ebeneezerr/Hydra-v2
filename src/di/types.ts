export type Token<T> = string & { __type?: T };

export const createToken = <T>(id: string): Token<T> => id as Token<T>;

export type Factory<T> = () => T;

export interface ProviderRecord {
  token: Token<unknown>;
  factory: Factory<unknown>;
}
