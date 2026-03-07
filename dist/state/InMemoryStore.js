"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryStore = void 0;
const Version_1 = require("./Version");
const OptimisticLockError_1 = require("./OptimisticLockError");
/**
 * InMemoryStore implements StateStore using an in-memory Map.
 * Useful for testing and development.
 */
class InMemoryStore {
    store = new Map();
    async get(id) {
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
    async save(resource, expectedVersion) {
        const id = resource.metadata.name;
        const entry = this.store.get(id);
        // Check optimistic lock
        if (entry) {
            if (entry.version !== expectedVersion) {
                throw new OptimisticLockError_1.OptimisticLockError(id, expectedVersion, entry.version);
            }
        }
        else if (expectedVersion !== Version_1.INITIAL_VERSION) {
            throw new OptimisticLockError_1.OptimisticLockError(id, expectedVersion, Version_1.INITIAL_VERSION);
        }
        // Compute next version
        const nextVersion = (0, Version_1.createVersion)(Number(expectedVersion) + 1);
        // Create history entry
        const historyEntry = {
            version: nextVersion,
            timestamp: new Date().toISOString(),
            previousState: entry?.resource,
            changeReason: 'save',
        };
        // Store
        const newEntry = {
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
    async list() {
        const result = [];
        for (const entry of this.store.values()) {
            result.push({
                resource: entry.resource,
                version: entry.version,
            });
        }
        return result;
    }
    async delete(id) {
        this.store.delete(id);
    }
}
exports.InMemoryStore = InMemoryStore;
