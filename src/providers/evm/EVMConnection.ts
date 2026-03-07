import { Connection } from '../Connection';
import { JsonRpcProvider } from 'ethers';

/**
 * EVMConnection manages an ethers.js provider connection.
 */
export class EVMConnection implements Connection {
  private provider: JsonRpcProvider;

  constructor(
    public readonly chainId: number,
    public readonly rpcUrl: string
  ) {
    this.provider = new JsonRpcProvider(rpcUrl, chainId);
  }

  /**
   * Check if the connection is still active.
   */
  async isConnected(): Promise<boolean> {
    try {
      const network = await this.provider.getNetwork();
      return network.chainId === BigInt(this.chainId);
    } catch {
      return false;
    }
  }

  /**
   * Get the underlying ethers.js provider.
   */
  getProvider(): JsonRpcProvider {
    return this.provider;
  }

  /**
   * Disconnect (ethers.js providers don't need explicit cleanup, but we support it).
   */
  async disconnect(): Promise<void> {
    // ethers.js v6 doesn't have explicit disconnect, but we can destroy resources if needed
    return;
  }
}
