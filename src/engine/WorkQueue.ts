/**
 * Worker task type.
 */
export type Task<T> = () => Promise<T>;

/**
 * WorkQueue manages concurrent execution of tasks with a concurrency limit.
 */
export class WorkQueue {
  private readonly maxConcurrency: number;

  constructor(maxConcurrency: number = 5) {
    this.maxConcurrency = maxConcurrency;
  }

  /**
   * Execute an array of tasks with concurrency control.
   * Tasks are executed in order, but up to maxConcurrency can run simultaneously.
   */
  async execute<T>(tasks: Task<T>[]): Promise<T[]> {
    const results: T[] = [];
    let activeCount = 0;
    let currentIndex = 0;
    const promises: Promise<void>[] = [];

    const executeNext = async (): Promise<void> => {
      while (currentIndex < tasks.length) {
        if (activeCount >= this.maxConcurrency) {
          // Wait for one to complete
          await Promise.race(promises);
          // Remove completed from promises
          promises.splice(0, promises.length);
        }

        const index = currentIndex;
        currentIndex++;
        activeCount++;

        const promise = (async () => {
          try {
            const result = await tasks[index]();
            results[index] = result;
          } finally {
            activeCount--;
          }
        })();

        promises.push(promise);
      }

      // Wait for remaining
      if (promises.length > 0) {
        await Promise.all(promises);
      }
    };

    await executeNext();
    return results;
  }
}
