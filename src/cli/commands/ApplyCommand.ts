import chalk from 'chalk';
import { Container } from '../../di/Container';
import { ResourceGraph } from '../../engine/ResourceGraph';
import { Reconciler } from '../../engine/Reconciler';
import { InMemoryStore } from '../../state/InMemoryStore';
import { PlanFormatter } from '../formatters/PlanFormatter';
import { ProgressRenderer } from '../formatters/ProgressRenderer';
import { InteractivePrompts } from '../prompts/InteractivePrompts';

/**
 * ApplyCommand shows plan, prompts for confirmation, executes changes.
 */
export class ApplyCommand {
  async execute(
    _configFile: string,
    autoApprove: boolean,
    _container: Container
  ): Promise<void> {
    const prompts = new InteractivePrompts();
    const formatter = new PlanFormatter();
    const progress = new ProgressRenderer();

    prompts.info('Building resource graph...');

    // Create a resource graph
    const graph = new ResourceGraph();

    // Mock: add sample resources
    graph.addResource({
      apiVersion: 'hydra.io/v1' as const,
      kind: 'Network' as const,
      metadata: { name: 'mainnet' },
      spec: { rpc: 'https://eth.rpc', chainId: 1 },
    });

    prompts.success('Graph built');

    // Plan changes
    prompts.info('Planning changes...');
    const store = new InMemoryStore();
    const reconciler = new Reconciler(5, store);
    const changes = await reconciler.plan(graph);

    // Show plan
    console.log('\n' + formatter.formatPlan(changes) + '\n');

    // Ask for confirmation unless --auto-approve
    if (!autoApprove) {
      const confirmed = await prompts.confirm(
        'Do you want to apply these changes?'
      );
      if (!confirmed) {
        prompts.warn('Apply cancelled');
        return;
      }
    }

    // Execute changes
    prompts.info('Applying changes...');
    progress.update({
      total: changes.length,
      current: 0,
      operation: 'Preparing changes',
    });

    const results = await reconciler.execute(changes);

    // Display results
    for (const result of results) {
      if (result.status.phase === 'Succeeded') {
        prompts.success(`${result.resourceName}: ${result.status.message}`);
      } else {
        prompts.error(
          `${result.resourceName}: ${result.status.message}`
        );
      }
    }

    prompts.success('Apply complete');
  }
}
