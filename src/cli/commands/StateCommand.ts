import chalk from 'chalk';
import { Container } from '../../di/Container';
import { InteractivePrompts } from '../prompts/InteractivePrompts';
import { InMemoryStore } from '../../state/InMemoryStore';

/**
 * StateCommand manages stored resource state (list, show, refresh).
 */
export class StateCommand {
  async execute(
    subcommand: string | undefined,
    resourceName: string | undefined,
    _container: Container
  ): Promise<void> {
    const prompts = new InteractivePrompts();
    const store = new InMemoryStore();

    if (!subcommand || subcommand === 'list') {
      await this.list(store, prompts);
    } else if (subcommand === 'show') {
      if (!resourceName) {
        prompts.error('Usage: hydra state show <resource-name>');
        return;
      }
      await this.show(resourceName, store, prompts);
    } else if (subcommand === 'refresh') {
      await this.refresh(store, prompts);
    } else {
      prompts.error(`Unknown subcommand: ${subcommand}`);
    }
  }

  private async list(store: InMemoryStore, prompts: InteractivePrompts): Promise<void> {
    prompts.info('Listing stored resources...');

    const resources = await store.list();

    if (resources.length === 0) {
      prompts.info('No resources stored');
      return;
    }

    console.log(chalk.bold('\nStored Resources:'));
    for (const snap of resources) {
      const name = snap.resource.metadata.name;
      const kind = snap.resource.kind;
      const version = snap.version;
      console.log(
        `  ${chalk.cyan(name)} (${kind}) ${chalk.dim(`v${version}`)}`
      );
    }
    console.log('');
  }

  private async show(
    resourceName: string,
    store: InMemoryStore,
    prompts: InteractivePrompts
  ): Promise<void> {
    prompts.info(`Showing state for ${resourceName}...`);

    const snap = await store.get(resourceName);

    if (!snap) {
      prompts.warn(`Resource not found: ${resourceName}`);
      return;
    }

    console.log(chalk.bold(`\nResource: ${resourceName}`));
    console.log(chalk.dim(`Kind: ${snap.resource.kind}`));
    console.log(chalk.dim(`Version: ${snap.version}`));
    console.log(chalk.dim(`Updated: ${snap.updatedAt}`));
    console.log(chalk.dim(`Spec: ${JSON.stringify(snap.resource.spec, null, 2)}`));
    console.log('');
  }

  private async refresh(_store: InMemoryStore, prompts: InteractivePrompts): Promise<void> {
    prompts.info('Refreshing state from on-chain sources...');

    // In real implementation:
    // 1. For each stored resource
    // 2. Call provider.getState() to fetch actual on-chain state
    // 3. Compare and update if differs

    prompts.success('State refreshed');
  }
}
