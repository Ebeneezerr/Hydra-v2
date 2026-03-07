"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OptimisticLockError = void 0;
class OptimisticLockError extends Error {
    id;
    expectedVersion;
    actualVersion;
    constructor(id, expectedVersion, actualVersion) {
        super(`Optimistic lock failed for resource "${id}": expected version ${expectedVersion}, but current version is ${actualVersion}`);
        this.id = id;
        this.expectedVersion = expectedVersion;
        this.actualVersion = actualVersion;
        this.name = 'OptimisticLockError';
    }
}
exports.OptimisticLockError = OptimisticLockError;
