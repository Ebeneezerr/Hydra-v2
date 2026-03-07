import { ProviderCapability } from './types/ProviderCapability';
import { ValidationResultType } from './types/ValidationResult';
import { ProviderChangeSet } from './types/ChangeSet';
import { Connection } from './Connection';
import { AnyResource } from '../resources/Resource';
import { ResourceStatus } from '../resources/ResourceStatus';
export interface ProviderState {
    address?: string;
    codehash?: string;
    storageLayout?: Record<string, unknown>;
    adminAddress?: string;
}
/**
 * Provider interface for blockchain and external state management.
 */
export interface Provider {
    /**
     * Name of the provider (e.g., "EVMProvider").
     */
    name: string;
    /**
     * Capabilities supported by this provider.
     */
    capabilities(): ProviderCapability[];
    /**
     * Connect to the blockchain or service.
     */
    connect(rpcUrl: string, chainId: number): Promise<Connection>;
    /**
     * Validate a resource spec for correctness and feasibility.
     */
    validate(resource: AnyResource): Promise<ValidationResultType>;
    /**
     * Get current on-chain state of a resource.
     */
    getState(resource: AnyResource): Promise<ProviderState>;
    /**
     * Plan what operations are needed to bring desired to actual state.
     */
    plan(desired: AnyResource, actual?: ProviderState): Promise<ProviderChangeSet[]>;
    /**
     * Apply a set of changes to the blockchain.
     */
    apply(changes: ProviderChangeSet[], connection: Connection): Promise<ResourceStatus>;
}
