import { Version } from './Version';
export declare class OptimisticLockError extends Error {
    readonly id: string;
    readonly expectedVersion: Version;
    readonly actualVersion: Version;
    constructor(id: string, expectedVersion: Version, actualVersion: Version);
}
