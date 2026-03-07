import chalk from 'chalk';
import { ChangeSet } from '../../engine/ChangeSet';

/**
 * PlanFormatter renders change plans with colors and summary.
 */
export class PlanFormatter {
  /**
   * Format a list of changes for display.
   */
  formatPlan(changes: ChangeSet[]): string {
    if (changes.length === 0) {
      return chalk.dim('(no changes)');
    }

    const lines: string[] = [];
    let created = 0;
    let updated = 0;
    let deleted = 0;

    for (const change of changes) {
      let icon = '•';
      let color = chalk.blue;

      switch (change.action) {
        case 'create':
          icon = '+';
          color = chalk.green;
          created++;
          break;
        case 'update':
          icon = '~';
          color = chalk.yellow;
          updated++;
          break;
        case 'delete':
          icon = '-';
          color = chalk.red;
          deleted++;
          break;
      }

      const resource = change.resource.metadata.name;
      const kind = change.resource.kind;
      lines.push(
        color(`  ${icon} ${resource}`) + chalk.dim(` (${kind})`)
      );
    }

    const summary = [
      created > 0 ? chalk.green(`+${created}`) : null,
      updated > 0 ? chalk.yellow(`~${updated}`) : null,
      deleted > 0 ? chalk.red(`-${deleted}`) : null,
    ]
      .filter(Boolean)
      .join(' ');

    return lines.join('\n') + '\n' + chalk.dim(`Summary: ${summary}`);
  }

  /**
   * Format a single change for detailed view.
   */
  formatChange(change: ChangeSet): string {
    const lines: string[] = [];
    lines.push(chalk.bold(`Resource: ${change.resource.metadata.name}`));
    lines.push(chalk.dim(`Kind: ${change.resource.kind}`));
    lines.push(chalk.dim(`Action: ${change.action}`));

    if (change.oldVersion !== undefined) {
      lines.push(chalk.dim(`Previous Version: ${change.oldVersion}`));
    }

    return lines.join('\n');
  }
}
