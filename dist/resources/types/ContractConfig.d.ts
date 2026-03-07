export interface ContractConfig {
    address?: string;
    abi?: unknown;
    bytecode?: string;
    sourcePath?: string;
    contractName?: string;
    constructorArgs?: unknown[];
    deploymentTool?: 'ethers' | 'foundry';
    rpcUrl?: string;
    privateKey?: string;
    chainId?: number;
}
