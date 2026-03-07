import { AnyResource } from '../resources/Resource';
import { Version } from '../state/Version';
export type ChangeAction = 'create' | 'update' | 'delete';
export interface ChangeSet {
    action: ChangeAction;
    resource: AnyResource;
    oldVersion?: Version;
}
