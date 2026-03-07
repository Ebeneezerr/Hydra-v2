import { Metadata } from './Metadata';
import { ResourceSpecMap, KindForSpec } from './types/ResourceConfig';
import { ResourceStatus } from './ResourceStatus';
export type APIVersion = 'hydra.io/v1';
/**
 * Resource<T> takes a spec type T and enforces that the `kind` field
 * corresponds to the spec via `KindForSpec<T>`.
 */
export type Resource<TSpec> = {
    apiVersion: APIVersion;
    kind: KindForSpec<TSpec>;
    metadata: Metadata;
    spec: TSpec;
    status?: ResourceStatus;
};
export type AnyResource = {
    apiVersion: APIVersion;
    kind: keyof ResourceSpecMap;
    metadata: Metadata;
    spec: unknown;
    status?: ResourceStatus;
};
