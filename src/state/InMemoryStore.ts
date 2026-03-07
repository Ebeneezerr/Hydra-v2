import { StateStore } from './StateStore';
import { AnyResource } from '../resources/Resource';
import { StateSnapshot } from './StateSnapshot';
import { Version, createVersion, INITIAL_VERSION } from './Version';
import { OptimisticLockError } from './OptimisticLockError';
import { HistoryEntry } from './history/HistoryEntry';

interface StoredEntry {
  resource: AnyResource;
  version: Version;
  history: HistoryEntry[];
}

/**
 * InMemoryStore implements StateStore using an in-memory Map.
 * Useful for testing and development.
 */
export class InMemoryStore implements StateStore {
  private store = new Map<string, StoredEntry>();

  async get(id: string): Promise<StateSnapshot | undefined> {
    const entry = this.store.get(id);
    if (!entry) {
      return undefined;
    }
    return {
      resource: entry.resource,
      version: entry.version,
      updatedAt: new Date().toISOString(),
    };
  }

  async save(resource: AnyResource, expectedVersion: Version): Promise<StateSnapshot> {
    const id = resource.metadata.name;
    const entry = this.store.get(id);

    // Check optimistic lock
    if (entry) {
      if (entry.version !== expectedVersion) {
        throw new OptimisticLockError(id, expectedVersion, entry.version);
      }
    } else if (expectedVersion !== INITIAL_VERSION) {
      throw new OptimisticLockError(id, expectedVersion, INITIAL_VERSION);
    }

    // Compute next version
    const nextVersion = createVersion(Number(expectedVersion) + 1);

    // Create history entry
    const historyEntry: HistoryEntry = {
      version: nextVersion,
      timestamp: new Date().toISOString(),
      previousState: entry?.resource,
      changeReason: 'save',
    };

    // Store
    const newEntry: StoredEntry = {
      resource,
      version: nextVersion,
      history: entry ? [...entry.history, historyEntry] : [historyEntry],
    };

    this.store.set(id, newEntry);

    return {
      resource: newEntry.resource,
      version: newEntry.version,
      updatedAt: historyEntry.timestamp,
    };
  }

  async list(): Promise<StateSnapshot[]> {
    const result: StateSnapshot[] = [];
    for (const entry of this.store.values()) {
      result.push({
        resource: entry.resource,
        version: entry.version,
      });
    }
    return result;
  }

  async delete(id: string): Promise<void> {
    this.store.delete(id);
  }
}
