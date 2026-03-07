# Hydra-v2

A declarative infrastructure management tool for blockchain deployments.

## Features

- **Multi-provider support**: Deploy to Ethereum, Polygon, and other EVM-compatible chains
- **Deployment tools**: Support for both ethers.js and Foundry deployment
- **Resource management**: Declarative configuration of contracts and networks
- **State tracking**: Optimistic locking and state synchronization

## Contract Deployment

Hydra supports two deployment methods:

### Ethers.js Deployment (Default)

```typescript
{
  apiVersion: 'hydra.io/v1',
  kind: 'Contract',
  metadata: { name: 'my-contract' },
  spec: {
    deploymentTool: 'ethers',
    bytecode: '0x608060405234...',
    constructorArgs: ['arg1', 'arg2'],
    chainId: 1
  }
}
```

### Foundry Deployment

```typescript
{
  apiVersion: 'hydra.io/v1',
  kind: 'Contract',
  metadata: { name: 'my-contract' },
  spec: {
    deploymentTool: 'foundry',
    sourcePath: 'src/MyContract.sol',
    contractName: 'MyContract',
    constructorArgs: ['arg1', 'arg2'],
    rpcUrl: 'https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY',
    privateKey: '0x...',
    chainId: 1
  }
}
```

## Development

```bash
npm install
npm run build
npm run typecheck
```

## Testing

Run the test suite:

```bash
npx ts-node test-phase4.ts
```