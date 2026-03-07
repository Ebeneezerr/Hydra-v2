import { ChangeSet } from '../../engine/ChangeSet';
/**
 * PlanFormatter renders change plans with colors and summary.
 */
export declare class PlanFormatter {
    /**
     * Format a list of changes for display.
     */
    formatPlan(changes: ChangeSet[]): string;
    /**
     * Format a single change for detailed view.
     */
    formatChange(change: ChangeSet): string;
}
