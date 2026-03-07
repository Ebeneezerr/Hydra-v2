import { ResourceGraph } from './ResourceGraph';
import { ChangeSet } from './ChangeSet';
import { ReconcileResult } from './ReconcileResult';
import { StateStore } from '../state/StateStore';
import { EventEmitter } from './events/EventEmitter';
/**
 * Reconciler orchestrates the reconciliation of resources.
 * It plans changes via diff and executes them with concurrency control.
 */
export declare class Reconciler {
    private store;
    private workQueue;
    private backoff;
    private eventEmitter;
    constructor(maxConcurrency: number | undefined, store: StateStore);
    /**
     * Plan reconciliation changes by comparing desired (from graph) with actual (from store).
     */
    plan(graph: ResourceGraph): Promise<ChangeSet[]>;
    /**
     * Execute planned changes and return results.
     */
    execute(changes: ChangeSet[]): Promise<ReconcileResult[]>;
    /**
     * Access the event emitter for subscribing to engine events.
     */
    getEventEmitter(): EventEmitter;
}
