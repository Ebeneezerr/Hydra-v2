"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackoffStrategy = void 0;
/**
 * BackoffStrategy implements exponential backoff with jitter.
 */
class BackoffStrategy {
    maxRetries;
    baseDelayMs;
    maxDelayMs;
    constructor(maxRetries = 5, baseDelayMs = 100, maxDelayMs = 32000) {
        this.maxRetries = maxRetries;
        this.baseDelayMs = baseDelayMs;
        this.maxDelayMs = maxDelayMs;
    }
    /**
     * Calculate delay for attempt number.
     * Exponential: baseDelayMs * 2^attempt, capped at maxDelayMs, with small jitter.
     */
    getDelayMs(attempt) {
        const exponential = this.baseDelayMs * Math.pow(2, attempt);
        const capped = Math.min(exponential, this.maxDelayMs);
        const jitter = capped * 0.1 * Math.random(); // ±10% jitter
        return capped + jitter;
    }
    /**
     * Check if we should retry.
     */
    shouldRetry(attempt) {
        return attempt < this.maxRetries;
    }
    /**
     * Returns max retries constant.
     */
    getMaxRetries() {
        return this.maxRetries;
    }
}
exports.BackoffStrategy = BackoffStrategy;
