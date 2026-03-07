"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reconciler = void 0;
const Version_1 = require("../state/Version");
const WorkQueue_1 = require("./WorkQueue");
const EventEmitter_1 = require("./events/EventEmitter");
const BackoffStrategy_1 = require("./BackoffStrategy");
/**
 * Reconciler orchestrates the reconciliation of resources.
 * It plans changes via diff and executes them with concurrency control.
 */
class Reconciler {
    store;
    workQueue;
    backoff;
    eventEmitter;
    constructor(maxConcurrency = 5, store) {
        this.store = store;
        this.workQueue = new WorkQueue_1.WorkQueue(maxConcurrency);
        this.backoff = new BackoffStrategy_1.BackoffStrategy(5, 100);
        this.eventEmitter = new EventEmitter_1.EventEmitter();
    }
    /**
     * Plan reconciliation changes by comparing desired (from graph) with actual (from store).
     */
    async plan(graph) {
        const changes = [];
        const sorted = graph.topologicalSort();
        for (const name of sorted) {
            const desired = graph.getResource(name);
            if (!desired)
                continue;
            const actual = await this.store.get(name);
            if (!actual) {
                // Create
                changes.push({
                    action: 'create',
                    resource: desired,
                });
            }
            else if (JSON.stringify(actual.resource.spec) !== JSON.stringify(desired.spec)) {
                // Update
                changes.push({
                    action: 'update',
                    resource: desired,
                    oldVersion: actual.version,
                });
            }
        }
        return changes;
    }
    /**
     * Execute planned changes and return results.
     */
    async execute(changes) {
        const results = [];
        const tasks = changes.map((change) => async () => {
            const name = change.resource.metadata.name;
            let attempts = 0;
            while (attempts <= this.backoff.getMaxRetries()) {
                try {
                    this.eventEmitter.emit({
                        type: 'resource-executing',
                        resourceName: name,
                        timestamp: new Date().toISOString(),
                    });
                    const expectedVersion = change.oldVersion ?? Version_1.INITIAL_VERSION;
                    const snapshot = await this.store.save(change.resource, expectedVersion);
                    const result = {
                        resourceName: name,
                        status: {
                            phase: 'Succeeded',
                            message: `${change.action} succeeded`,
                        },
                    };
                    this.eventEmitter.emit({
                        type: 'resource-completed',
                        resourceName: name,
                        timestamp: new Date().toISOString(),
                    });
                    results.push(result);
                    return;
                }
                catch (err) {
                    const error = err instanceof Error ? err : new Error(String(err));
                    if (this.backoff.shouldRetry(attempts)) {
                        attempts++;
                        const delayMs = this.backoff.getDelayMs(attempts - 1);
                        await new Promise((resolve) => setTimeout(resolve, delayMs));
                    }
                    else {
                        const result = {
                            resourceName: name,
                            status: {
                                phase: 'Failed',
                                message: error.message,
                            },
                            error,
                        };
                        this.eventEmitter.emit({
                            type: 'resource-failed',
                            resourceName: name,
                            timestamp: new Date().toISOString(),
                            error,
                        });
                        results.push(result);
                        return;
                    }
                }
            }
        });
        await this.workQueue.execute(tasks);
        return results;
    }
    /**
     * Access the event emitter for subscribing to engine events.
     */
    getEventEmitter() {
        return this.eventEmitter;
    }
}
exports.Reconciler = Reconciler;
