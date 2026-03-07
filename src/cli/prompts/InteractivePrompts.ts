import chalk from 'chalk';

/**
 * InteractivePrompts handles user input for CLI decisions.
 */
export class InteractivePrompts {
  /**
   * Ask user for yes/no confirmation.
   */
  async confirm(message: string): Promise<boolean> {
    return new Promise((resolve) => {
      process.stdout.write(chalk.yellow(`${message} (y/n): `));

      process.stdin.once('data', (data: Buffer) => {
        const answer = data.toString().trim().toLowerCase();
        resolve(answer === 'y' || answer === 'yes');
      });
    });
  }

  /**
   * Display a message.
   */
  info(message: string): void {
    console.log(chalk.cyan('ℹ') + ' ' + message);
  }

  /**
   * Display a warning.
   */
  warn(message: string): void {
    console.log(chalk.yellow('⚠') + ' ' + message);
  }

  /**
   * Display an error.
   */
  error(message: string): void {
    console.log(chalk.red('✗') + ' ' + message);
  }

  /**
   * Display a success message.
   */
  success(message: string): void {
    console.log(chalk.green('✓') + ' ' + message);
  }
}
