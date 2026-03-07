import { Version } from './Version';

export class OptimisticLockError extends Error {
  constructor(
    public readonly id: string,
    public readonly expectedVersion: Version,
    public readonly actualVersion: Version
  ) {
    super(
      `Optimistic lock failed for resource "${id}": expected version ${expectedVersion}, but current version is ${actualVersion}`
    );
    this.name = 'OptimisticLockError';
  }
}
