import { Token, Factory } from './types';
export declare class Container {
    private factories;
    private singletons;
    /**
     * Register a singleton-scoped provider for a token.
     * Once resolved, the instance is cached and the same instance is returned subsequently.
     */
    register<T>(token: Token<T>, factory: Factory<T>): void;
    /**
     * Resolve a token to its singleton instance. If the instance was not yet created,
     * the registered factory is invoked and the result is cached.
     */
    resolve<T>(token: Token<T>): T;
    /**
     * Check whether a token has been registered.
     */
    has(token: Token<unknown>): boolean;
    /**
     * Clear all registrations and instances. Useful for tests.
     */
    clear(): void;
}
export default Container;
