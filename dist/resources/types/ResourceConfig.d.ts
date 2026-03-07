import { NetworkConfig } from './NetworkConfig';
import { ContractConfig } from './ContractConfig';
/**
 * Map resource kind string to its spec type.
 */
export interface ResourceSpecMap {
    Network: NetworkConfig;
    Contract: ContractConfig;
}
export type ResourceKind = keyof ResourceSpecMap;
export type SpecForKind<K extends ResourceKind> = ResourceSpecMap[K];
export type KindForSpec<T> = {
    [K in keyof ResourceSpecMap]: ResourceSpecMap[K] extends T ? K : never;
}[keyof ResourceSpecMap];
