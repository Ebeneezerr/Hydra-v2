"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkQueue = void 0;
/**
 * WorkQueue manages concurrent execution of tasks with a concurrency limit.
 */
class WorkQueue {
    maxConcurrency;
    constructor(maxConcurrency = 5) {
        this.maxConcurrency = maxConcurrency;
    }
    /**
     * Execute an array of tasks with concurrency control.
     * Tasks are executed in order, but up to maxConcurrency can run simultaneously.
     */
    async execute(tasks) {
        const results = [];
        let activeCount = 0;
        let currentIndex = 0;
        const promises = [];
        const executeNext = async () => {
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
                    }
                    finally {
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
exports.WorkQueue = WorkQueue;
