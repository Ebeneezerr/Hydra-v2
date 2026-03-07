import { Condition } from './Condition';
export type Phase = 'Pending' | 'Running' | 'Failed' | 'Succeeded';
export interface ResourceStatus {
    phase: Phase;
    conditions?: Condition[];
    message?: string;
}
