"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArcOptimizer = void 0;
/**
 * ArcOptimizer detects Arc chain and applies network-specific settings.
 */
class ArcOptimizer {
    ARC_CHAIN_ID = 5042002;
    /**
     * Determine if optimizations should be enabled for a chain.
     */
    isArcNetwork(chainId) {
        return chainId === this.ARC_CHAIN_ID;
    }
    /**
     * Get Arc-optimized configuration.
     */
    getOptimizations(chainId) {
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
    getUsdcAddress(chainId) {
        if (chainId === this.ARC_CHAIN_ID) {
            // Arc mainnet USDC address (example)
            return '0x0000000000000000000000000000000000000001';
        }
        return undefined;
    }
    /**
     * Estimate gas using USDC instead of native token (Arc optimization).
     */
    async estimateGasInUsdc(gasUnits, usdcPerGasUnit) {
        const cost = gasUnits * usdcPerGasUnit;
        return cost.toString();
    }
}
exports.ArcOptimizer = ArcOptimizer;
