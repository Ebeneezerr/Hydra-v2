import { Token, Factory } from './types';

export class Container {
  private factories = new Map<Token<unknown>, Factory<unknown>>();
  private singletons = new Map<Token<unknown>, unknown>();

  /**
   * Register a singleton-scoped provider for a token.
   * Once resolved, the instance is cached and the same instance is returned subsequently.
   */
  register<T>(token: Token<T>, factory: Factory<T>): void {
    if (this.factories.has(token)) {
      throw new Error(`Token already registered: ${String(token)}`);
    }
    this.factories.set(token, factory as Factory<unknown>);
  }

  /**
   * Resolve a token to its singleton instance. If the instance was not yet created,
   * the registered factory is invoked and the result is cached.
   */
  resolve<T>(token: Token<T>): T {
    if (this.singletons.has(token)) {
      return this.singletons.get(token) as T;
    }

    const factory = this.factories.get(token) as Factory<T> | undefined;
    if (!factory) {
      throw new Error(`No provider registered for token: ${String(token)}`);
    }

    const instance = factory();
    this.singletons.set(token, instance as unknown);
    return instance;
  }

  /**
   * Check whether a token has been registered.
   */
  has(token: Token<unknown>): boolean {
    return this.factories.has(token);
  }

  /**
   * Clear all registrations and instances. Useful for tests.
   */
  clear(): void {
    this.factories.clear();
    this.singletons.clear();
  }
}

export default Container;
