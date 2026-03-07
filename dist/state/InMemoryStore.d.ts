import { StateStore } from './StateStore';
import { AnyResource } from '../resources/Resource';
import { StateSnapshot } from './StateSnapshot';
import { Version } from './Version';
/**
 * InMemoryStore implements StateStore using an in-memory Map.
 * Useful for testing and development.
 */
export declare class InMemoryStore implements StateStore {
    private store;
    get(id: string): Promise<StateSnapshot | undefined>;
    save(resource: AnyResource, expectedVersion: Version): Promise<StateSnapshot>;
    list(): Promise<StateSnapshot[]>;
    delete(id: string): Promise<void>;
}
