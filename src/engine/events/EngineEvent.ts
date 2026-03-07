import { AnyResource } from '../../resources/Resource';

export type EngineEventType =
  | 'reconcile-start'
  | 'reconcile-end'
  | 'resource-planned'
  | 'resource-executing'
  | 'resource-completed'
  | 'resource-failed'
  | 'cycle-detected';

export interface EngineEvent {
  type: EngineEventType;
  timestamp: string; // ISO 8601
  resourceName?: string;
  message?: string;
  error?: Error;
  resource?: AnyResource;
}
