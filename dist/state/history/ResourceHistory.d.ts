import { HistoryEntry } from './HistoryEntry';
export interface ResourceHistory {
    resourceId: string;
    entries: HistoryEntry[];
}
