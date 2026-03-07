import { Version } from '../Version';
import { AnyResource } from '../../resources/Resource';

export interface HistoryEntry {
  version: Version;
  timestamp: string; // ISO 8601
  previousState: AnyResource | undefined;
  changeReason: string | undefined;
}
