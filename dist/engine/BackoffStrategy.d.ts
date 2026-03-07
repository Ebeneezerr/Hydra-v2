/**
 * BackoffStrategy implements exponential backoff with jitter.
 */
export declare class BackoffStrategy {
    private readonly maxRetries;
    private readonly baseDelayMs;
    private readonly maxDelayMs;
    constructor(maxRetries?: number, baseDelayMs?: number, maxDelayMs?: number);
    /**
     * Calculate delay for attempt number.
     * Exponential: baseDelayMs * 2^attempt, capped at maxDelayMs, with small jitter.
     */
    getDelayMs(attempt: number): number;
    /**
     * Check if we should retry.
     */
    shouldRetry(attempt: number): boolean;
    /**
     * Returns max retries constant.
     */
    getMaxRetries(): number;
}
