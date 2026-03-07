export interface DeploymentOptions {
    salt?: string;
    constructorArgs?: unknown[];
    proxyType?: 'uups' | 'transparent' | 'beacon' | 'direct';
    initData?: string;
    deploymentTool?: 'ethers' | 'foundry';
    sourcePath?: string;
    contractName?: string;
    rpcUrl?: string;
    privateKey?: string;
    chainId?: number;
}
export interface DeploymentResult {
    deploymentAddress: string;
    implementationAddress?: string;
    transactionHash: string;
    blockNumber: number;
}
/**
 * ContractDeployer handles contract deployment with support for proxies and CREATE2.
 */
export declare class ContractDeployer {
    private foundryDeployer;
    /**
     * Calculate deterministic CREATE2 address.
     */
    calculateCreate2Address(factory: string, salt: string, bytecodeHash: string): string;
    /**
     * Verify bytecode hash matches expected.
     */
    verifyBytecodeHash(bytecode: string, expectedHash: string): boolean;
    /**
     * Generate salt for CREATE2 from a seed string.
     */
    generateSalt(seed: string): string;
    /**
     * Deploy a contract using the specified tool (ethers or foundry).
     */
    deploy(bytecode: string, options: DeploymentOptions): Promise<DeploymentResult>;
    /**
     * Deploy using Foundry.
     */
    private deployWithFoundry;
    /**
     * Deploy using ethers.js (original implementation).
     */
    private deployWithEthers;
    /**
     * Mock deployment signature - kept for backward compatibility.
     * @deprecated Use deploy() instead.
     */
    simulateDeployment(bytecode: string, options: DeploymentOptions): Promise<DeploymentResult>;
}
