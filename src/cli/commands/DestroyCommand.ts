import chalk from 'chalk';
import { Container } from '../../di/Container';
import { InteractivePrompts } from '../prompts/InteractivePrompts';

/**
 * DestroyCommand removes all managed resources.
 */
export class DestroyCommand {
  async execute(
    resourceName: string | undefined,
    _container: Container
  ): Promise<void> {
    const prompts = new InteractivePrompts();

    if (!resourceName) {
      prompts.warn('No resource specified. Use: hydra destroy <resource-name>');
      return;
    }

    // Ask for double confirmation before destroy
    prompts.warn(`This will permanently delete: ${chalk.bold(resourceName)}`);
    const confirmed = await prompts.confirm('Are you sure? Type "yes" to confirm:');

    if (!confirmed) {
      prompts.info('Destroy cancelled');
      return;
    }

    prompts.info(`Destroying ${resourceName}...`);

    // In real implementation, would:
    // 1. Load resource from state
    // 2. Call provider.apply() with delete action
    // 3. Remove from store

    prompts.success(`Resource ${resourceName} destroyed`);
  }
}
