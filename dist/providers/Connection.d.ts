/**
 * Connection represents an active session to a blockchain network.
 */
export interface Connection {
    /**
     * Chain ID this connection is on.
     */
    chainId: number;
    /**
     * RPC URL this connection uses.
     */
    rpcUrl: string;
    /**
     * Whether the connection is still active.
     */
    isConnected(): Promise<boolean>;
    /**
     * Close/disconnect this connection.
     */
    disconnect(): Promise<void>;
}
