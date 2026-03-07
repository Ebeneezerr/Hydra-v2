"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DependencyResolver = void 0;
/**
 * DependencyResolver extracts resource references from specs using template patterns.
 */
class DependencyResolver {
    // Pattern: ${resources.name} or ${resources.name.property...}
    // We only capture the resource name (first identifier after resources.)
    pattern = /\$\{resources\.([a-zA-Z0-9_-]+)(?:\..*)?\}/g;
    /**
     * Extract all resource names that a spec depends on.
     */
    extractDependencies(spec) {
        const dependencies = new Set();
        const text = JSON.stringify(spec);
        let match;
        while ((match = this.pattern.exec(text)) !== null) {
            // match[1] is the resource name (before any property access)
            const resourceName = match[1];
            dependencies.add(resourceName);
        }
        return dependencies;
    }
}
exports.DependencyResolver = DependencyResolver;
