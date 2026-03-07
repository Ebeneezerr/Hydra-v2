import { AnyResource } from '../resources/Resource';
/**
 * ResourceGraph builds and manages a directed acyclic graph (DAG) of resources.
 * Resources are nodes; dependencies are directed edges.
 */
export declare class ResourceGraph {
    private nodes;
    private resolver;
    private cycleDetector;
    private adjList;
    /**
     * Add a resource to the graph. Dependencies are extracted from the spec.
     */
    addResource(resource: AnyResource): void;
    /**
     * Build the adjacency list and check for cycles.
     */
    buildDAG(): void;
    /**
     * Return sorted resource names in topological order (dependencies first).
     */
    topologicalSort(): string[];
    /**
     * Get all resources that depend on a given resource.
     */
    getDependents(name: string): string[];
    /**
     * Get a resource node by name.
     */
    getResource(name: string): AnyResource | undefined;
    /**
     * Get all resources in the graph.
     */
    getResources(): AnyResource[];
    /**
     * Clear the graph.
     */
    clear(): void;
}
