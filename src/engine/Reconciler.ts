import { ResourceGraph } from './ResourceGraph';
import { ChangeSet } from './ChangeSet';
import { ReconcileResult } from './ReconcileResult';
import { StateStore } from '../state/StateStore';
import { INITIAL_VERSION, createVersion } from '../state/Version';
import { WorkQueue } from './WorkQueue';
import { Phase } from '../resources/ResourceStatus';
import { EventEmitter } from './events/EventEmitter';
import { BackoffStrategy } from './BackoffStrategy';

/**
 * Reconciler orchestrates the reconciliation of resources.
 * It plans changes via diff and executes them with concurrency control.
 */
export class Reconciler {
  private workQueue: WorkQueue;
  private backoff: BackoffStrategy;
  private eventEmitter: EventEmitter;

  constructor(
    maxConcurrency: number = 5,
    private store: StateStore
  ) {
    this.workQueue = new WorkQueue(maxConcurrency);
    this.backoff = new BackoffStrategy(5, 100);
    this.eventEmitter = new EventEmitter();
  }

  /**
   * Plan reconciliation changes by comparing desired (from graph) with actual (from store).
   */
  async plan(graph: ResourceGraph): Promise<ChangeSet[]> {
    const changes: ChangeSet[] = [];
    const sorted = graph.topologicalSort();

    for (const name of sorted) {
      const desired = graph.getResource(name);
      if (!desired) continue;

      const actual = await this.store.get(name);

      if (!actual) {
        // Create
        changes.push({
          action: 'create',
          resource: desired,
        });
      } else if (JSON.stringify(actual.resource.spec) !== JSON.stringify(desired.spec)) {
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
  async execute(changes: ChangeSet[]): Promise<ReconcileResult[]> {
    const results: ReconcileResult[] = [];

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

          const expectedVersion = change.oldVersion ?? INITIAL_VERSION;
          const snapshot = await this.store.save(change.resource, expectedVersion);

          const result: ReconcileResult = {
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
        } catch (err: unknown) {
          const error = err instanceof Error ? err : new Error(String(err));

          if (this.backoff.shouldRetry(attempts)) {
            attempts++;
            const delayMs = this.backoff.getDelayMs(attempts - 1);
            await new Promise((resolve) => setTimeout(resolve, delayMs));
          } else {
            const result: ReconcileResult = {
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
  getEventEmitter(): EventEmitter {
    return this.eventEmitter;
  }
}
