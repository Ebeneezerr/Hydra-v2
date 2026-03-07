export class CycleError extends Error {
  constructor(public readonly cyclePath: string[]) {
    super(`Cycle detected: ${cyclePath.join(' -> ')}`);
    this.name = 'CycleError';
  }
}

/**
 * CycleDetector uses DFS to detect cycles in a DAG.
 */
export class CycleDetector {
  /**
   * Detect cycles in an adjacency list representation.
   * Throws CycleError if a cycle is found.
   */
  detectCycles(adj: Map<string, string[]>): void {
    const WHITE = 0; // unvisited
    const GRAY = 1;  // visiting
    const BLACK = 2; // visited

    const colors = new Map<string, number>();
    for (const node of adj.keys()) {
      colors.set(node, WHITE);
    }

    const parent = new Map<string, string | null>();

    const dfs = (node: string, path: string[]): void => {
      colors.set(node, GRAY);

      const neighbors = adj.get(node) || [];
      for (const neighbor of neighbors) {
        const color = colors.get(neighbor) ?? WHITE;

        if (color === GRAY) {
          // Back edge found - cycle
          throw new CycleError([...path, node, neighbor]);
        } else if (color === WHITE) {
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
