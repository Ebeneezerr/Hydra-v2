import { AnyResource } from '../resources/Resource';
import { ResourceStatus } from '../resources/ResourceStatus';
/**
 * Controller interface for custom resource reconciliation logic.
 */
export interface Controller {
    /**
     * Reconcile a desired resource state with actual state.
     * Returns the desired status after attempting reconciliation.
     */
    reconcile(desired: AnyResource, actual?: AnyResource): Promise<ResourceStatus>;
}
