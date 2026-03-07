import chalk from 'chalk';

interface ProgressState {
  total: number;
  current: number;
  operation: string;
}

/**
 * ProgressRenderer displays progress with spinner and status.
 */
export class ProgressRenderer {
  private spinnerChars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  private spinnerIndex = 0;
  private state: ProgressState = {
    total: 0,
    current: 0,
    operation: '',
  };

  /**
   * Update progress state.
   */
  update(state: Partial<ProgressState>): void {
    this.state = { ...this.state, ...state };
  }

  /**
   * Render current progress.
   */
  render(): string {
    const spinner = this.spinnerChars[this.spinnerIndex % this.spinnerChars.length];
    this.spinnerIndex++;

    if (this.state.total === 0) {
      return chalk.blue(`${spinner} ${this.state.operation}`);
    }

    const percent = Math.round((this.state.current / this.state.total) * 100);
    const bar = this.renderProgressBar(percent);

    return (
      chalk.blue(`${spinner}`) +
      ` [${bar}] ${percent}% ${chalk.dim(this.state.operation)}`
    );
  }

  /**
   * Render completion.
   */
  renderComplete(): string {
    return chalk.green('✓') + ` Completed: ${this.state.operation}`;
  }

  /**
   * Render failure.
   */
  renderError(message: string): string {
    return chalk.red('✗') + ` Error: ${message}`;
  }

  /**
   * Render a simple progress bar.
   */
  private renderProgressBar(percent: number): string {
    const width = 20;
    const filled = Math.round((width * percent) / 100);
    const empty = width - filled;

    const bar =
      chalk.green('█'.repeat(filled)) + chalk.dim('░'.repeat(empty));

    return bar;
  }
}
