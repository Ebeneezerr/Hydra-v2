import { Resource } from './Resource';

export type ResourceEventType = 'resource-created' | 'resource-updated' | 'resource-deleted';

export interface ResourceEvent<TSpec> {
  type: ResourceEventType;
  resource: Resource<TSpec>;
  timestamp?: string; // ISO
}
