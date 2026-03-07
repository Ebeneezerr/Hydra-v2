import { ResourceStatus } from '../resources/ResourceStatus';
export interface ReconcileResult {
    resourceName: string;
    status: ResourceStatus;
    error?: Error;
}
