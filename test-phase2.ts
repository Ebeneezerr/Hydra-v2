import { InMemoryStore } from './src/state/InMemoryStore';
import { OptimisticLockError } from './src/state/OptimisticLockError';
import { INITIAL_VERSION, createVersion } from './src/state/Version';

async function testInMemoryStore() {
  const store = new InMemoryStore();

  // Create initial resource
  const resource = {
    apiVersion: 'hydra.io/v1' as const,
    kind: 'Network' as const,
    metadata: { name: 'test' },
    spec: { rpc: 'http://localhost', chainId: 1 },
  };

  // Save with version 0 (INITIAL_VERSION)
  const snapshot1 = await store.save(resource, INITIAL_VERSION);
  console.log('✓ Initial save succeeded, version:', snapshot1.version);

  // Get the resource
  const v1 = await store.get('test');
  if (!v1) throw new Error('Resource not found');
  console.log('✓ Retrieved resource, version:', v1.version);

  // Save with version 1
  const snapshot2 = await store.save(v1.resource, createVersion(1));
  console.log('✓ Second save succeeded, version:', snapshot2.version);

  // Try to save again with the old version 1 (should fail)
  try {
    await store.save(v1.resource, createVersion(1));
    throw new Error('Should have thrown OptimisticLockError');
  } catch (e) {
    if (e instanceof OptimisticLockError) {
      console.log('✓ Optimistic lock error thrown as expected');
      console.log('  Expected version:', e.expectedVersion);
      console.log('  Actual version:', e.actualVersion);
    } else {
      throw e;
    }
  }

  // List all resources
  const all = await store.list();
  console.log('✓ List returned', all.length, 'resource(s)');

  // Delete resource
  await store.delete('test');
  const deleted = await store.get('test');
  console.log('✓ Delete succeeded, resource is now:', deleted);
}

testInMemoryStore().catch((err) => {
  console.error('✗ Test failed:', err);
  process.exit(1);
});
