import { ResourceGraph } from './src/engine/ResourceGraph';
import assert from 'assert';

async function testResourceGraph() {
  const graph = new ResourceGraph();

  // Add resource "a" with no dependencies
  graph.addResource({
    apiVersion: 'hydra.io/v1' as const,
    kind: 'Network' as const,
    metadata: { name: 'a' },
    spec: {},
  });

  // Add resource "b" that depends on "a"
  graph.addResource({
    apiVersion: 'hydra.io/v1' as const,
    kind: 'Contract' as const,
    metadata: { name: 'b' },
    spec: { ref: '${resources.a.metadata.name}', address: '0x123' },
  });

  // Test topological sort
  const order = graph.topologicalSort();
  console.log('Topological order:', order);

  // Verify order: "a" must come before "b"
  assert.deepEqual(order, ['a', 'b'], 'Expected order [a, b]');

  // Test getDependents
  const dependentsOfA = graph.getDependents('a');
  console.log('Dependents of a:', dependentsOfA);
  assert.deepEqual(dependentsOfA, ['b'], 'Expected [b] to depend on a');

  // Test getResource
  const resourceA = graph.getResource('a');
  assert(resourceA?.metadata.name === 'a', 'Should retrieve resource a');

  console.log('✓ All ResourceGraph tests passed');
}

testResourceGraph().catch((err) => {
  console.error('✗ Test failed:', err);
  process.exit(1);
});
