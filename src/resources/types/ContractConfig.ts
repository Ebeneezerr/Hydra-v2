export interface ContractConfig {
  address?: string;
  abi?: unknown;
  bytecode?: string;
  sourcePath?: string; // Path to Solidity source file for Foundry
  contractName?: string; // Contract name for Foundry deployment
  constructorArgs?: unknown[]; // Constructor arguments
  deploymentTool?: 'ethers' | 'foundry'; // Default to ethers
  rpcUrl?: string; // RPC URL for deployment
  privateKey?: string; // Private key for deployment
  chainId?: number; // Chain ID for deployment
}
