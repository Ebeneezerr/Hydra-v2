"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CycleDetector = exports.CycleError = void 0;
class CycleError extends Error {
    cyclePath;
    constructor(cyclePath) {
        super(`Cycle detected: ${cyclePath.join(' -> ')}`);
        this.cyclePath = cyclePath;
        this.name = 'CycleError';
    }
}
exports.CycleError = CycleError;
/**
 * CycleDetector uses DFS to detect cycles in a DAG.
 */
class CycleDetector {
    /**
     * Detect cycles in an adjacency list representation.
     * Throws CycleError if a cycle is found.
     */
    detectCycles(adj) {
        const WHITE = 0; // unvisited
        const GRAY = 1; // visiting
        const BLACK = 2; // visited
        const colors = new Map();
        for (const node of adj.keys()) {
            colors.set(node, WHITE);
        }
        const parent = new Map();
        const dfs = (node, path) => {
            colors.set(node, GRAY);
            const neighbors = adj.get(node) || [];
            for (const neighbor of neighbors) {
                const color = colors.get(neighbor) ?? WHITE;
                if (color === GRAY) {
                    // Back edge found - cycle
                    throw new CycleError([...path, node, neighbor]);
                }
                else if (color === WHITE) {
                    dfs(neighbor, [...path, node]);
                }
            }
            colors.set(node, BLACK);
        };
        for (const node of adj.keys()) {
            if (colors.get(node) === WHITE) {
                dfs(node, []);
            }
        }
    }
}
exports.CycleDetector = CycleDetector;
