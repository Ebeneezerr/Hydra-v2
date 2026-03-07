/**
 * DependencyResolver extracts resource references from specs using template patterns.
 */
export declare class DependencyResolver {
    private readonly pattern;
    /**
     * Extract all resource names that a spec depends on.
     */
    extractDependencies(spec: unknown): Set<string>;
}
