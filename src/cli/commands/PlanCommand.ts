import chalk from 'chalk';
import { Container } from '../../di/Container';
import { ResourceGraph } from '../../engine/ResourceGraph';
import { Reconciler } from '../../engine/Reconciler';
import { InMemoryStore } from '../../state/InMemoryStore';
import { PlanFormatter } from '../formatters/PlanFormatter';
import { InteractivePrompts } from '../prompts/InteractivePrompts';

/**
 * PlanCommand loads config, builds resource graph, and shows planned changes.
 */
export class PlanCommand {
  async execute(_configFile: string, _container: Container): Promise<void> {
    const prompts = new InteractivePrompts();
    const formatter = new PlanFormatter();

    prompts.info('Building resource graph...');

    // Create a resource graph
    const graph = new ResourceGraph();

    // Mock: add some sample resources for demonstration
    // In real usage, these would be loaded from config file
    graph.addResource({
      apiVersion: 'hydra.io/v1' as const,
      kind: 'Network' as const,
      metadata: { name: 'mainnet' },
      spec: { rpc: 'https://eth.rpc', chainId: 1 },
    });

    prompts.success('Graph built');

    prompts.info('Comparing with stored state...');

    // Create reconciler with in-memory store
    const store = new InMemoryStore();
    const reconciler = new Reconciler(5, store);

    // Plan changes
    const changes = await reconciler.plan(graph);

    prompts.info(`Found ${changes.length} change(s)`);

    // Format and display plan
    const formatted = formatter.formatPlan(changes);
    console.log('\n' + formatted + '\n');

    if (changes.length > 0) {
      prompts.info('Run `hydra apply` to apply these changes');
    }
  }
}
