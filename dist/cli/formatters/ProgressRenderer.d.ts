interface ProgressState {
    total: number;
    current: number;
    operation: string;
}
/**
 * ProgressRenderer displays progress with spinner and status.
 */
export declare class ProgressRenderer {
    private spinnerChars;
    private spinnerIndex;
    private state;
    /**
     * Update progress state.
     */
    update(state: Partial<ProgressState>): void;
    /**
     * Render current progress.
     */
    render(): string;
    /**
     * Render completion.
     */
    renderComplete(): string;
    /**
     * Render failure.
     */
    renderError(message: string): string;
    /**
     * Render a simple progress bar.
     */
    private renderProgressBar;
}
export {};
