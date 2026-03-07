"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanFormatter = void 0;
const chalk_1 = __importDefault(require("chalk"));
/**
 * PlanFormatter renders change plans with colors and summary.
 */
class PlanFormatter {
    /**
     * Format a list of changes for display.
     */
    formatPlan(changes) {
        if (changes.length === 0) {
            return chalk_1.default.dim('(no changes)');
        }
        const lines = [];
        let created = 0;
        let updated = 0;
        let deleted = 0;
        for (const change of changes) {
            let icon = '•';
            let color = chalk_1.default.blue;
            switch (change.action) {
                case 'create':
                    icon = '+';
                    color = chalk_1.default.green;
                    created++;
                    break;
                case 'update':
                    icon = '~';
                    color = chalk_1.default.yellow;
                    updated++;
                    break;
                case 'delete':
                    icon = '-';
                    color = chalk_1.default.red;
                    deleted++;
                    break;
            }
            const resource = change.resource.metadata.name;
            const kind = change.resource.kind;
            lines.push(color(`  ${icon} ${resource}`) + chalk_1.default.dim(` (${kind})`));
        }
        const summary = [
            created > 0 ? chalk_1.default.green(`+${created}`) : null,
            updated > 0 ? chalk_1.default.yellow(`~${updated}`) : null,
            deleted > 0 ? chalk_1.default.red(`-${deleted}`) : null,
        ]
            .filter(Boolean)
            .join(' ');
        return lines.join('\n') + '\n' + chalk_1.default.dim(`Summary: ${summary}`);
    }
    /**
     * Format a single change for detailed view.
     */
    formatChange(change) {
        const lines = [];
        lines.push(chalk_1.default.bold(`Resource: ${change.resource.metadata.name}`));
        lines.push(chalk_1.default.dim(`Kind: ${change.resource.kind}`));
        lines.push(chalk_1.default.dim(`Action: ${change.action}`));
        if (change.oldVersion !== undefined) {
            lines.push(chalk_1.default.dim(`Previous Version: ${change.oldVersion}`));
        }
        return lines.join('\n');
    }
}
exports.PlanFormatter = PlanFormatter;
