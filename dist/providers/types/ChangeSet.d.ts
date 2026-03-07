export type ProviderChangeAction = 'deploy-contract' | 'call-method' | 'set-storage' | 'transfer-ether' | 'update-proxy';
export interface ProviderChangeSet {
    id: string;
    action: ProviderChangeAction;
    chainId: number;
    target?: string;
    data?: string;
    value?: string;
    estimatedGas?: string;
    deploymentTool?: 'ethers' | 'foundry';
    sourcePath?: string;
    contractName?: string;
    constructorArgs?: unknown[];
    rpcUrl?: string;
    privateKey?: string;
}
