import { Token, Factory } from './types';

export interface Injectable<T> {
  token: Token<T>;
  factory: Factory<T>;
}

export const createInjectable = <T>(token: Token<T>, factory: Factory<T>): Injectable<T> => ({
  token,
  factory
});
