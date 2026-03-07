import { Version } from '../Version';
import { AnyResource } from '../../resources/Resource';
export interface HistoryEntry {
    version: Version;
    timestamp: string;
    previousState: AnyResource | undefined;
    changeReason: string | undefined;
}
