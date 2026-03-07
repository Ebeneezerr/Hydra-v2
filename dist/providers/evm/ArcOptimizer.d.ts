/**
 * ArcOptimizer applies chain-specific optimizations for the Arc network.
 */
export interface ArcOptimizations {
    useUsdcGasEstimation: boolean;
    finalityPollIntervalMs: number;
    autoRetryOnFailure: boolean;
}
/**
 * ArcOptimizer detects Arc chain and applies network-specific settings.
 */
export declare class ArcOptimizer {
    private readonly ARC_CHAIN_ID;
    /**
     * Determine if optimizations should be enabled for a chain.
     */
    isArcNetwork(chainId: number): boolean;
    /**
     * Get Arc-optimized configuration.
     */
    getOptimizations(chainId: number): ArcOptimizations;
    /**
     * Get the USDC token address for the chain.
     */
    getUsdcAddress(chainId: number): string | undefined;
    /**
     * Estimate gas using USDC instead of native token (Arc optimization).
     */
    estimateGasInUsdc(gasUnits: number, usdcPerGasUnit: number): Promise<string>;
}
