/**
 * Worker task type.
 */
export type Task<T> = () => Promise<T>;
/**
 * WorkQueue manages concurrent execution of tasks with a concurrency limit.
 */
export declare class WorkQueue {
    private readonly maxConcurrency;
    constructor(maxConcurrency?: number);
    /**
     * Execute an array of tasks with concurrency control.
     * Tasks are executed in order, but up to maxConcurrency can run simultaneously.
     */
    execute<T>(tasks: Task<T>[]): Promise<T[]>;
}
