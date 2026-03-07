import { DeploymentOptions, DeploymentResult } from './ContractDeployer';
export interface FoundryDeploymentOptions extends DeploymentOptions {
    sourcePath: string;
    contractName: string;
    rpcUrl: string;
    privateKey: string;
    chainId?: number;
    constructorArgs?: string[];
}
/**
 * FoundryDeployer handles contract deployment using Foundry's Forge CLI.
 */
export declare class FoundryDeployer {
    /**
     * Deploy a contract using Foundry's forge create command.
     */
    deploy(options: FoundryDeploymentOptions): Promise<DeploymentResult>;
    /**
     * Parse Forge deployment output to extract deployment result.
     */
    private parseForgeOutput;
    /**
     * Verify that Forge is installed and available.
     */
    verifyForgeInstallation(): Promise<boolean>;
}
