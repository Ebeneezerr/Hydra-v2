"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanCommand = void 0;
const ResourceGraph_1 = require("../../engine/ResourceGraph");
const Reconciler_1 = require("../../engine/Reconciler");
const InMemoryStore_1 = require("../../state/InMemoryStore");
const PlanFormatter_1 = require("../formatters/PlanFormatter");
const InteractivePrompts_1 = require("../prompts/InteractivePrompts");
/**
 * PlanCommand loads config, builds resource graph, and shows planned changes.
 */
class PlanCommand {
    async execute(_configFile, _container) {
        const prompts = new InteractivePrompts_1.InteractivePrompts();
        const formatter = new PlanFormatter_1.PlanFormatter();
        prompts.info('Building resource graph...');
        // Create a resource graph
        const graph = new ResourceGraph_1.ResourceGraph();
        // Mock: add some sample resources for demonstration
        // In real usage, these would be loaded from config file
        graph.addResource({
            apiVersion: 'hydra.io/v1',
            kind: 'Network',
            metadata: { name: 'mainnet' },
            spec: { rpc: 'https://eth.rpc', chainId: 1 },
        });
        prompts.success('Graph built');
        prompts.info('Comparing with stored state...');
        // Create reconciler with in-memory store
        const store = new InMemoryStore_1.InMemoryStore();
        const reconciler = new Reconciler_1.Reconciler(5, store);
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
exports.PlanCommand = PlanCommand;
