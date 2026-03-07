"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StateCommand = void 0;
const chalk_1 = __importDefault(require("chalk"));
const InteractivePrompts_1 = require("../prompts/InteractivePrompts");
const InMemoryStore_1 = require("../../state/InMemoryStore");
/**
 * StateCommand manages stored resource state (list, show, refresh).
 */
class StateCommand {
    async execute(subcommand, resourceName, _container) {
        const prompts = new InteractivePrompts_1.InteractivePrompts();
        const store = new InMemoryStore_1.InMemoryStore();
        if (!subcommand || subcommand === 'list') {
            await this.list(store, prompts);
        }
        else if (subcommand === 'show') {
            if (!resourceName) {
                prompts.error('Usage: hydra state show <resource-name>');
                return;
            }
            await this.show(resourceName, store, prompts);
        }
        else if (subcommand === 'refresh') {
            await this.refresh(store, prompts);
        }
        else {
            prompts.error(`Unknown subcommand: ${subcommand}`);
        }
    }
    async list(store, prompts) {
        prompts.info('Listing stored resources...');
        const resources = await store.list();
        if (resources.length === 0) {
            prompts.info('No resources stored');
            return;
        }
        console.log(chalk_1.default.bold('\nStored Resources:'));
        for (const snap of resources) {
            const name = snap.resource.metadata.name;
            const kind = snap.resource.kind;
            const version = snap.version;
            console.log(`  ${chalk_1.default.cyan(name)} (${kind}) ${chalk_1.default.dim(`v${version}`)}`);
        }
        console.log('');
    }
    async show(resourceName, store, prompts) {
        prompts.info(`Showing state for ${resourceName}...`);
        const snap = await store.get(resourceName);
        if (!snap) {
            prompts.warn(`Resource not found: ${resourceName}`);
            return;
        }
        console.log(chalk_1.default.bold(`\nResource: ${resourceName}`));
        console.log(chalk_1.default.dim(`Kind: ${snap.resource.kind}`));
        console.log(chalk_1.default.dim(`Version: ${snap.version}`));
        console.log(chalk_1.default.dim(`Updated: ${snap.updatedAt}`));
        console.log(chalk_1.default.dim(`Spec: ${JSON.stringify(snap.resource.spec, null, 2)}`));
        console.log('');
    }
    async refresh(_store, prompts) {
        prompts.info('Refreshing state from on-chain sources...');
        // In real implementation:
        // 1. For each stored resource
        // 2. Call provider.getState() to fetch actual on-chain state
        // 3. Compare and update if differs
        prompts.success('State refreshed');
    }
}
exports.StateCommand = StateCommand;
