import { Provider, ProviderState } from '../Provider';
import { Connection } from '../Connection';
import { ProviderCapability } from '../types/ProviderCapability';
import { ValidationResultType } from '../types/ValidationResult';
import { ProviderChangeSet } from '../types/ChangeSet';
import { AnyResource } from '../../resources/Resource';
import { ResourceStatus } from '../../resources/ResourceStatus';
import { EVMConnection } from './EVMConnection';
import { ProxyDetector } from './ProxyDetector';
import { ContractDeployer } from './ContractDeployer';
import { ArcOptimizer } from './ArcOptimizer';

/**
 * EVMProvider implements the Provider interface for EVM-compatible blockchains.
 * Supports Ethereum, Arc, Polygon, and other EVM chains.
 */
export class EVMProvider implements Provider {
  name = 'EVMProvider';
  private proxyDetector = new ProxyDetector();
  private contractDeployer = new ContractDeployer();
  private arcOptimizer = new ArcOptimizer();

  /**
   * Get capabilities supported by this provider.
   */
  capabilities(): ProviderCapability[] {
    return [
      { name: 'contract-deploy', enabled: true },
      { name: 'contract-call', enabled: true },
      { name: 'state-query', enabled: true },
      { name: 'transaction-submit', enabled: true },
      { name: 'block-monitoring', enabled: true },
      { name: 'event-filtering', enabled: true },
      { name: 'proxy-detection', enabled: true },
      { name: 'gas-estimation', enabled: true },
      { name: 'arc-optimization', enabled: true },
    ];
  }

  /**
   * Connect to an EVM network via RPC.
   */
  async connect(rpcUrl: string, chainId: number): Promise<Connection> {
    const connection = new EVMConnection(chainId, rpcUrl);

    // Verify connection is valid
    const isConnected = await connection.isConnected();
    if (!isConnected) {
      throw new Error(`Failed to connect to ${rpcUrl} (chainId: ${chainId})`);
    }

    return connection;
  }

  /**
   * Validate a resource spec for EVM deployment.
   */
  async validate(resource: AnyResource): Promise<ValidationResultType> {
    const issues: Array<{ code: string; message: string; severity: 'error' | 'warning' | 'info' }> = [];

    // Basic validation: check that spec has required fields for EVM contracts
    const spec = resource.spec as any;
    const deploymentTool = spec.deploymentTool || 'ethers';

    if (!spec.address) {
      // For deployment, we need different fields based on the tool
      if (deploymentTool === 'foundry') {
        if (!spec.sourcePath) {
          issues.push({
            code: 'MISSING_SOURCE_PATH',
            message: 'Foundry deployment requires sourcePath',
            severity: 'error',
          });
        }
        if (!spec.contractName) {
          issues.push({
            code: 'MISSING_CONTRACT_NAME',
            message: 'Foundry deployment requires contractName',
            severity: 'error',
          });
        }
        if (!spec.rpcUrl) {
          issues.push({
            code: 'MISSING_RPC_URL',
            message: 'Foundry deployment requires rpcUrl',
            severity: 'error',
          });
        }
        if (!spec.privateKey) {
          issues.push({
            code: 'MISSING_PRIVATE_KEY',
            message: 'Foundry deployment requires privateKey',
            severity: 'error',
          });
        }
      } else {
        // ethers deployment
        if (!spec.bytecode && !spec.abi) {
          issues.push({
            code: 'MISSING_CONTRACT_INFO',
            message: 'Ethers deployment requires bytecode or abi',
            severity: 'error',
          });
        }
      }
    }

    const valid = issues.every((i) => i.severity !== 'error');

    return {
      valid,
      issues,
    };
  }

  /**
   * Get current on-chain state of a contract resource.
   */
  async getState(resource: AnyResource): Promise<ProviderState> {
    const spec = resource.spec as any;

    if (!spec.address) {
      return {};
    }

    // In a real implementation, this would query the blockchain via a connected provider
    // For now, return a structure that would be populated by actual ethers.js calls
    return {
      address: spec.address,
      codehash: '0x' + '0'.repeat(64), // Would be actual codehash from provider
      storageLayout: {},
    };
  }

  /**
   * Plan changes needed to align desired resource with actual state.
   */
  async plan(desired: AnyResource, actual?: ProviderState): Promise<ProviderChangeSet[]> {
    const changes: ProviderChangeSet[] = [];
    const spec = desired.spec as any;

    // If no actual state (not deployed), plan a deployment
    if (!actual || !actual.address) {
      changes.push({
        id: `deploy-${desired.metadata.name}`,
        action: 'deploy-contract',
        chainId: spec.chainId || 1,
        data: spec.bytecode,
        estimatedGas: '1000000',
        deploymentTool: spec.deploymentTool || 'ethers',
        sourcePath: spec.sourcePath,
        contractName: spec.contractName,
        constructorArgs: spec.constructorArgs,
        rpcUrl: spec.rpcUrl,
        privateKey: spec.privateKey,
      });
    } else if (spec.bytecode && actual.codehash !== spec.bytecodeHash) {
      // If bytecode differs, plan an upgrade (for proxies)
      changes.push({
        id: `upgrade-${desired.metadata.name}`,
        action: 'update-proxy',
        chainId: spec.chainId || 1,
        target: actual.address,
        data: spec.bytecode,
        estimatedGas: '500000',
        deploymentTool: spec.deploymentTool || 'ethers',
        sourcePath: spec.sourcePath,
        contractName: spec.contractName,
        constructorArgs: spec.constructorArgs,
        rpcUrl: spec.rpcUrl,
        privateKey: spec.privateKey,
      });
    }

    return changes;
  }

  /**
   * Apply planned changes to the blockchain.
   */
  async apply(changes: ProviderChangeSet[], connection: Connection): Promise<ResourceStatus> {
    // Verify connection is still valid
    const isConnected = await connection.isConnected();
    if (!isConnected) {
      return {
        phase: 'Failed',
        message: 'Connection lost during apply',
      };
    }

    try {
      for (const change of changes) {
        if (change.action === 'deploy-contract') {
          const deployOptions: any = {
            deploymentTool: change.deploymentTool || 'ethers',
            chainId: change.chainId,
          };

          if (change.sourcePath) deployOptions.sourcePath = change.sourcePath;
          if (change.contractName) deployOptions.contractName = change.contractName;
          if (change.constructorArgs) deployOptions.constructorArgs = change.constructorArgs;
          if (change.rpcUrl) deployOptions.rpcUrl = change.rpcUrl;
          if (change.privateKey) deployOptions.privateKey = change.privateKey;

          await this.contractDeployer.deploy(change.data || '', deployOptions);
        }
        // Handle other change types...
      }

      return {
        phase: 'Succeeded',
        message: 'Changes applied successfully',
      };
    } catch (error) {
      return {
        phase: 'Failed',
        message: `Apply failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  }
}
