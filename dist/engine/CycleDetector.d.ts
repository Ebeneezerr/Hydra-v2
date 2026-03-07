export declare class CycleError extends Error {
    readonly cyclePath: string[];
    constructor(cyclePath: string[]);
}
/**
 * CycleDetector uses DFS to detect cycles in a DAG.
 */
export declare class CycleDetector {
    /**
     * Detect cycles in an adjacency list representation.
     * Throws CycleError if a cycle is found.
     */
    detectCycles(adj: Map<string, string[]>): void;
}
