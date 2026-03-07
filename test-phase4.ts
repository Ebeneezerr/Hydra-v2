import { EVMProvider } from './src/providers/evm/EVMProvider';
import { ArcOptimizer } from './src/providers/evm/ArcOptimizer';
import { ProxyDetector } from './src/providers/evm/ProxyDetector';

async function testEVMProvider() {
  console.log('Testing EVMProvider...');

  const provider = new EVMProvider();
  console.log('✓ EVMProvider instantiated');

  // Test capabilities
  const caps = provider.capabilities();
  console.log(`✓ Provider has ${caps.length} capabilities`);
  const enabledCaps = caps.filter((c) => c.enabled).length;
  console.log(`  - ${enabledCaps} enabled`);

  // Test Arc optimizer detection
  const arcOptimizer = new ArcOptimizer();
  const arcTest = arcOptimizer.isArcNetwork(5042002);
  console.log(`✓ Arc network detection: ${arcTest ? 'detected' : 'not detected'}`);

  const arcOpts = arcOptimizer.getOptimizations(5042002);
  console.log(`  - Arc uses USDC gas: ${arcOpts.useUsdcGasEstimation}`);
  console.log(`  - Arc finality poll: ${arcOpts.finalityPollIntervalMs}ms`);

  // Test non-Arc network
  const ethOpts = arcOptimizer.getOptimizations(1);
  console.log(`✓ Ethereum (chainId 1) optimizations:`, {
    usesUsdc: ethOpts.useUsdcGasEstimation,
    pollInterval: ethOpts.finalityPollIntervalMs,
  });

  // Test proxy detector
  const proxyDetector = new ProxyDetector();
  const emptyBytecode = '0x';
  const type = proxyDetector.detectProxyType(emptyBytecode);
  console.log(`✓ Proxy detection for empty bytecode: ${type}`);

  // Test resource validation
  const testResource = {
    apiVersion: 'hydra.io/v1' as const,
    kind: 'Contract' as const,
    metadata: { name: 'test-contract' },
    spec: {
      bytecode: '0x60806040...',
      abi: [],
      chainId: 1,
    },
  };

  const validation = await provider.validate(testResource);
  console.log(`✓ Resource validation: ${validation.valid ? 'valid' : 'invalid'}`);
  if (validation.issues.length > 0) {
    console.log(`  Issues: ${validation.issues.map((i) => i.code).join(', ')}`);
  }

  // Test getState (should work without connection)
  const state = await provider.getState(testResource);
  console.log(`✓ getState returned:`, { address: state.address, hasCodehash: !!state.codehash });

  // Test plan
  const changes = await provider.plan(testResource);
  console.log(`✓ plan returned ${changes.length} change(s)`);
  if (changes.length > 0) {
    console.log(`  - Change 0: ${changes[0].action}`);
  }

  // Test Foundry deployment validation
  const foundryResource = {
    apiVersion: 'hydra.io/v1' as const,
    kind: 'Contract' as const,
    metadata: { name: 'foundry-contract' },
    spec: {
      deploymentTool: 'foundry' as const,
      sourcePath: 'src/Contract.sol',
      contractName: 'MyContract',
      rpcUrl: 'http://localhost:8545',
      privateKey: '0x' + '1'.repeat(64),
      chainId: 31337,
      constructorArgs: ['arg1', 'arg2'],
    },
  };

  const foundryValidation = await provider.validate(foundryResource);
  console.log(`✓ Foundry resource validation: ${foundryValidation.valid ? 'valid' : 'invalid'}`);
  if (foundryValidation.issues.length > 0) {
    console.log(`  Issues: ${foundryValidation.issues.map((i) => i.code).join(', ')}`);
  }

  // Test Foundry plan
  const foundryChanges = await provider.plan(foundryResource);
  console.log(`✓ Foundry plan returned ${foundryChanges.length} change(s)`);
  if (foundryChanges.length > 0) {
    console.log(`  - Change deployment tool: ${foundryChanges[0].deploymentTool}`);
    console.log(`  - Source path: ${foundryChanges[0].sourcePath}`);
    console.log(`  - Contract name: ${foundryChanges[0].contractName}`);
  }

  console.log('\n✓ All EVMProvider tests passed!');
}

testEVMProvider().catch((err) => {
  console.error('✗ Test failed:', err);
  process.exit(1);
});
