/**
 * BackoffStrategy implements exponential backoff with jitter.
 */
export class BackoffStrategy {
  private readonly maxRetries: number;
  private readonly baseDelayMs: number;
  private readonly maxDelayMs: number;

  constructor(maxRetries: number = 5, baseDelayMs: number = 100, maxDelayMs: number = 32000) {
    this.maxRetries = maxRetries;
    this.baseDelayMs = baseDelayMs;
    this.maxDelayMs = maxDelayMs;
  }

  /**
   * Calculate delay for attempt number.
   * Exponential: baseDelayMs * 2^attempt, capped at maxDelayMs, with small jitter.
   */
  getDelayMs(attempt: number): number {
    const exponential = this.baseDelayMs * Math.pow(2, attempt);
    const capped = Math.min(exponential, this.maxDelayMs);
    const jitter = capped * 0.1 * Math.random(); // ±10% jitter
    return capped + jitter;
  }

  /**
   * Check if we should retry.
   */
  shouldRetry(attempt: number): boolean {
    return attempt < this.maxRetries;
  }

  /**
   * Returns max retries constant.
   */
  getMaxRetries(): number {
    return this.maxRetries;
  }
}
