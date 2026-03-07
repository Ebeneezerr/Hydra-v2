"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplyCommand = void 0;
const ResourceGraph_1 = require("../../engine/ResourceGraph");
const Reconciler_1 = require("../../engine/Reconciler");
const InMemoryStore_1 = require("../../state/InMemoryStore");
const PlanFormatter_1 = require("../formatters/PlanFormatter");
const ProgressRenderer_1 = require("../formatters/ProgressRenderer");
const InteractivePrompts_1 = require("../prompts/InteractivePrompts");
/**
 * ApplyCommand shows plan, prompts for confirmation, executes changes.
 */
class ApplyCommand {
    async execute(_configFile, autoApprove, _container) {
        const prompts = new InteractivePrompts_1.InteractivePrompts();
        const formatter = new PlanFormatter_1.PlanFormatter();
        const progress = new ProgressRenderer_1.ProgressRenderer();
        prompts.info('Building resource graph...');
        // Create a resource graph
        const graph = new ResourceGraph_1.ResourceGraph();
        // Mock: add sample resources
        graph.addResource({
            apiVersion: 'hydra.io/v1',
            kind: 'Network',
            metadata: { name: 'mainnet' },
            spec: { rpc: 'https://eth.rpc', chainId: 1 },
        });
        prompts.success('Graph built');
        // Plan changes
        prompts.info('Planning changes...');
        const store = new InMemoryStore_1.InMemoryStore();
        const reconciler = new Reconciler_1.Reconciler(5, store);
        const changes = await reconciler.plan(graph);
        // Show plan
        console.log('\n' + formatter.formatPlan(changes) + '\n');
        // Ask for confirmation unless --auto-approve
        if (!autoApprove) {
            const confirmed = await prompts.confirm('Do you want to apply these changes?');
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
            }
            else {
                prompts.error(`${result.resourceName}: ${result.status.message}`);
            }
        }
        prompts.success('Apply complete');
    }
}
exports.ApplyCommand = ApplyCommand;
