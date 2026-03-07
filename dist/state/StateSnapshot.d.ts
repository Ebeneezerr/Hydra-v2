import { Version } from './Version';
import { AnyResource } from '../resources/Resource';
export interface StateSnapshot {
    resource: AnyResource;
    version: Version;
    createdAt?: string;
    updatedAt?: string;
}
