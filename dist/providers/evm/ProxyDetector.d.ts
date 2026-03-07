export type ProxyType = 'uups' | 'transparent' | 'beacon' | 'none';
export interface ProxyInfo {
    type: ProxyType;
    implementation?: string;
    admin?: string;
}
/**
 * ProxyDetector identifies EVM proxy patterns from bytecode.
 */
export declare class ProxyDetector {
    /**
     * Detect proxy type from contract bytecode.
     * This is a simplified detection based on known signatures.
     */
    detectProxyType(bytecode: string): ProxyType;
    /**
     * Simplistic extraction of implementation address from storage slots.
     * This is a mock - real implementation would parse storage proofs.
     */
    extractImplementation(bytecode: string, proxyType: ProxyType): Promise<string | undefined>;
}
