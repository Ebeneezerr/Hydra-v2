import { Provider, ProviderState } from '../Provider';
import { Connection } from '../Connection';
import { ProviderCapability } from '../types/ProviderCapability';
import { ValidationResultType } from '../types/ValidationResult';
import { ProviderChangeSet } from '../types/ChangeSet';
import { AnyResource } from '../../resources/Resource';
import { ResourceStatus } from '../../resources/ResourceStatus';
/**
 * EVMProvider implements the Provider interface for EVM-compatible blockchains.
 * Supports Ethereum, Arc, Polygon, and other EVM chains.
 */
export declare class EVMProvider implements Provider {
    name: string;
    private proxyDetector;
    private contractDeployer;
    private arcOptimizer;
    /**
     * Get capabilities supported by this provider.
     */
    capabilities(): ProviderCapability[];
    /**
     * Connect to an EVM network via RPC.
     */
    connect(rpcUrl: string, chainId: number): Promise<Connection>;
    /**
     * Validate a resource spec for EVM deployment.
     */
    validate(resource: AnyResource): Promise<ValidationResultType>;
    /**
     * Get current on-chain state of a contract resource.
     */
    getState(resource: AnyResource): Promise<ProviderState>;
    /**
     * Plan changes needed to align desired resource with actual state.
     */
    plan(desired: AnyResource, actual?: ProviderState): Promise<ProviderChangeSet[]>;
    /**
     * Apply planned changes to the blockchain.
     */
    apply(changes: ProviderChangeSet[], connection: Connection): Promise<ResourceStatus>;
}
