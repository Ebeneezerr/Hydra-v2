"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DestroyCommand = void 0;
const chalk_1 = __importDefault(require("chalk"));
const InteractivePrompts_1 = require("../prompts/InteractivePrompts");
/**
 * DestroyCommand removes all managed resources.
 */
class DestroyCommand {
    async execute(resourceName, _container) {
        const prompts = new InteractivePrompts_1.InteractivePrompts();
        if (!resourceName) {
            prompts.warn('No resource specified. Use: hydra destroy <resource-name>');
            return;
        }
        // Ask for double confirmation before destroy
        prompts.warn(`This will permanently delete: ${chalk_1.default.bold(resourceName)}`);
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
exports.DestroyCommand = DestroyCommand;
