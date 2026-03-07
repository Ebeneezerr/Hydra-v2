"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Container = void 0;
class Container {
    factories = new Map();
    singletons = new Map();
    /**
     * Register a singleton-scoped provider for a token.
     * Once resolved, the instance is cached and the same instance is returned subsequently.
     */
    register(token, factory) {
        if (this.factories.has(token)) {
            throw new Error(`Token already registered: ${String(token)}`);
        }
        this.factories.set(token, factory);
    }
    /**
     * Resolve a token to its singleton instance. If the instance was not yet created,
     * the registered factory is invoked and the result is cached.
     */
    resolve(token) {
        if (this.singletons.has(token)) {
            return this.singletons.get(token);
        }
        const factory = this.factories.get(token);
        if (!factory) {
            throw new Error(`No provider registered for token: ${String(token)}`);
        }
        const instance = factory();
        this.singletons.set(token, instance);
        return instance;
    }
    /**
     * Check whether a token has been registered.
     */
    has(token) {
        return this.factories.has(token);
    }
    /**
     * Clear all registrations and instances. Useful for tests.
     */
    clear() {
        this.factories.clear();
        this.singletons.clear();
    }
}
exports.Container = Container;
exports.default = Container;
