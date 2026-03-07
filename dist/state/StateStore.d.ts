import { AnyResource } from '../resources/Resource';
import { StateSnapshot } from './StateSnapshot';
import { Version } from './Version';
/**
 * StateStore defines the interface for persisting and retrieving resource state.
 * Implementations must support optimistic concurrency control via Version.
 */
export interface StateStore {
    /**
     * Get a resource by ID.
     * Returns undefined if not found.
     */
    get(id: string): Promise<StateSnapshot | undefined>;
    /**
     * Save a resource with an expected version.
     * If the current version does not match expectedVersion, throws OptimisticLockError.
     * On success, increments the version.
     */
    save(resource: AnyResource, expectedVersion: Version): Promise<StateSnapshot>;
    /**
     * List all stored resources.
     */
    list(): Promise<StateSnapshot[]>;
    /**
     * Delete a resource by ID.
     */
    delete(id: string): Promise<void>;
}
