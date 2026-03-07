"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResourceGraph = void 0;
const DependencyResolver_1 = require("./DependencyResolver");
const CycleDetector_1 = require("./CycleDetector");
/**
 * ResourceGraph builds and manages a directed acyclic graph (DAG) of resources.
 * Resources are nodes; dependencies are directed edges.
 */
class ResourceGraph {
    nodes = new Map();
    resolver = new DependencyResolver_1.DependencyResolver();
    cycleDetector = new CycleDetector_1.CycleDetector();
    adjList = null;
    /**
     * Add a resource to the graph. Dependencies are extracted from the spec.
     */
    addResource(resource) {
        const name = resource.metadata.name;
        const dependencies = this.resolver.extractDependencies(resource.spec);
        this.nodes.set(name, {
            resource,
            dependencies,
        });
        // Invalidate cached adjacency list
        this.adjList = null;
    }
    /**
     * Build the adjacency list and check for cycles.
     */
    buildDAG() {
        const adj = new Map();
        for (const [name, node] of this.nodes.entries()) {
            if (!adj.has(name)) {
                adj.set(name, []);
            }
            for (const dep of node.dependencies) {
                if (!this.nodes.has(dep)) {
                    throw new Error(`Unknown dependency "${dep}" in resource "${name}"`);
                }
                // Dependency edge: if B depends on A, then A -> B in reverse, or B points to A?
                // In most DAG problems, if B depends on A, we want to process A first.
                // So we put an edge A -> B to mean "A must be processed before B"
                if (!adj.has(dep)) {
                    adj.set(dep, []);
                }
                adj.get(dep).push(name);
            }
        }
        // Check for cycles
        this.cycleDetector.detectCycles(adj);
        this.adjList = adj;
    }
    /**
     * Return sorted resource names in topological order (dependencies first).
     */
    topologicalSort() {
        if (!this.adjList) {
            this.buildDAG();
        }
        const adj = this.adjList;
        const visited = new Set();
        const stack = [];
        const dfs = (node) => {
            visited.add(node);
            const neighbors = adj.get(node) || [];
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    dfs(neighbor);
                }
            }
            stack.push(node);
        };
        for (const node of adj.keys()) {
            if (!visited.has(node)) {
                dfs(node);
            }
        }
        return stack.reverse();
    }
    /**
     * Get all resources that depend on a given resource.
     */
    getDependents(name) {
        if (!this.adjList) {
            this.buildDAG();
        }
        const dependents = [];
        const adj = this.adjList;
        for (const resource of this.nodes.values()) {
            if (resource.dependencies.has(name)) {
                dependents.push(resource.resource.metadata.name);
            }
        }
        return dependents;
    }
    /**
     * Get a resource node by name.
     */
    getResource(name) {
        return this.nodes.get(name)?.resource;
    }
    /**
     * Get all resources in the graph.
     */
    getResources() {
        return Array.from(this.nodes.values()).map((node) => node.resource);
    }
    /**
     * Clear the graph.
     */
    clear() {
        this.nodes.clear();
        this.adjList = null;
    }
}
exports.ResourceGraph = ResourceGraph;
