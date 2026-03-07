import { Connection } from '../Connection';
import { JsonRpcProvider } from 'ethers';
/**
 * EVMConnection manages an ethers.js provider connection.
 */
export declare class EVMConnection implements Connection {
    readonly chainId: number;
    readonly rpcUrl: string;
    private provider;
    constructor(chainId: number, rpcUrl: string);
    /**
     * Check if the connection is still active.
     */
    isConnected(): Promise<boolean>;
    /**
     * Get the underlying ethers.js provider.
     */
    getProvider(): JsonRpcProvider;
    /**
     * Disconnect (ethers.js providers don't need explicit cleanup, but we support it).
     */
    disconnect(): Promise<void>;
}
