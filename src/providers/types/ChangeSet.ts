export type ProviderChangeAction =
  | 'deploy-contract'
  | 'call-method'
  | 'set-storage'
  | 'transfer-ether'
  | 'update-proxy';

export interface ProviderChangeSet {
  id: string;
  action: ProviderChangeAction;
  chainId: number;
  target?: string; // contract address or recipient
  data?: string; // encoded call data or bytecode
  value?: string; // amount in wei
  estimatedGas?: string;
  // Foundry-specific fields
  deploymentTool?: 'ethers' | 'foundry';
  sourcePath?: string;
  contractName?: string;
  constructorArgs?: unknown[];
  rpcUrl?: string;
  privateKey?: string;
}
