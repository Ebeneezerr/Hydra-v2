"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EVMConnection = void 0;
const ethers_1 = require("ethers");
/**
 * EVMConnection manages an ethers.js provider connection.
 */
class EVMConnection {
    chainId;
    rpcUrl;
    provider;
    constructor(chainId, rpcUrl) {
        this.chainId = chainId;
        this.rpcUrl = rpcUrl;
        this.provider = new ethers_1.JsonRpcProvider(rpcUrl, chainId);
    }
    /**
     * Check if the connection is still active.
     */
    async isConnected() {
        try {
            const network = await this.provider.getNetwork();
            return network.chainId === BigInt(this.chainId);
        }
        catch {
            return false;
        }
    }
    /**
     * Get the underlying ethers.js provider.
     */
    getProvider() {
        return this.provider;
    }
    /**
     * Disconnect (ethers.js providers don't need explicit cleanup, but we support it).
     */
    async disconnect() {
        // ethers.js v6 doesn't have explicit disconnect, but we can destroy resources if needed
        return;
    }
}
exports.EVMConnection = EVMConnection;
