/**
 * ArcOptimizer applies chain-specific optimizations for the Arc network.
 */
export interface ArcOptimizations {
  // Use USDC for gas price estimation instead of native token
  useUsdcGasEstimation: boolean;
  // Poll for finality every N milliseconds (Arc has sub-second finality)
  finalityPollIntervalMs: number;
  // Automatically retry failed transactions on Arc
  autoRetryOnFailure: boolean;
}

/**
 * ArcOptimizer detects Arc chain and applies network-specific settings.
 */
export class ArcOptimizer {
  private readonly ARC_CHAIN_ID = 5042002;

  /**
   * Determine if optimizations should be enabled for a chain.
   */
  isArcNetwork(chainId: number): boolean {
    return chainId === this.ARC_CHAIN_ID;
  }

  /**
   * Get Arc-optimized configuration.
   */
  getOptimizations(chainId: number): ArcOptimizations {
    if (!this.isArcNetwork(chainId)) {
      // Default optimizations for other chains
      return {
        useUsdcGasEstimation: false,
        finalityPollIntervalMs: 1000,
        autoRetryOnFailure: false,
      };
    }

    // Arc-specific optimizations
    return {
      useUsdcGasEstimation: true, // Arc uses USDC gas accounting
      finalityPollIntervalMs: 100, // Arc achieves finality in ~100ms
      autoRetryOnFailure: true,
    };
  }

  /**
   * Get the USDC token address for the chain.
   */
  getUsdcAddress(chainId: number): string | undefined {
    if (chainId === this.ARC_CHAIN_ID) {
      // Arc mainnet USDC address (example)
      return '0x0000000000000000000000000000000000000001';
    }
    return undefined;
  }

  /**
   * Estimate gas using USDC instead of native token (Arc optimization).
   */
  async estimateGasInUsdc(
    gasUnits: number,
    usdcPerGasUnit: number
  ): Promise<string> {
    const cost = gasUnits * usdcPerGasUnit;
    return cost.toString();
  }
}
