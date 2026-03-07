"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContractDeployer = void 0;
const ethers_1 = require("ethers");
const FoundryDeployer_1 = require("./FoundryDeployer");
/**
 * ContractDeployer handles contract deployment with support for proxies and CREATE2.
 */
class ContractDeployer {
    foundryDeployer = new FoundryDeployer_1.FoundryDeployer();
    /**
     * Calculate deterministic CREATE2 address.
     */
    calculateCreate2Address(factory, salt, bytecodeHash) {
        return (0, ethers_1.getCreate2Address)(factory, salt, bytecodeHash);
    }
    /**
     * Verify bytecode hash matches expected.
     */
    verifyBytecodeHash(bytecode, expectedHash) {
        const hash = (0, ethers_1.keccak256)(bytecode);
        return hash.toLowerCase() === expectedHash.toLowerCase();
    }
    /**
     * Generate salt for CREATE2 from a seed string.
     */
    generateSalt(seed) {
        return (0, ethers_1.keccak256)(Buffer.from(seed, 'utf-8'));
    }
    /**
     * Deploy a contract using the specified tool (ethers or foundry).
     */
    async deploy(bytecode, options) {
        const { deploymentTool = 'ethers' } = options;
        if (deploymentTool === 'foundry') {
            return this.deployWithFoundry(bytecode, options);
        }
        else {
            return this.deployWithEthers(bytecode, options);
        }
    }
    /**
     * Deploy using Foundry.
     */
    async deployWithFoundry(bytecode, options) {
        const { sourcePath, contractName, rpcUrl, privateKey, constructorArgs = [], chainId, } = options;
        if (!sourcePath || !contractName || !rpcUrl || !privateKey) {
            throw new Error('Foundry deployment requires sourcePath, contractName, rpcUrl, and privateKey');
        }
        const foundryOptions = {
            sourcePath,
            contractName,
            rpcUrl,
            privateKey,
            ...(chainId && { chainId }),
            constructorArgs: constructorArgs.map(arg => arg?.toString() || ''),
        };
        return this.foundryDeployer.deploy(foundryOptions);
    }
    /**
     * Deploy using ethers.js (original implementation).
     */
    async deployWithEthers(bytecode, options) {
        // Mock implementation - would use actual ethers deployment
        const mockAddress = '0x' + Math.random().toString(16).substr(2, 40);
        const mockTxHash = '0x' + Math.random().toString(16).substr(2, 64);
        return {
            deploymentAddress: mockAddress,
            transactionHash: mockTxHash,
            blockNumber: Math.floor(Math.random() * 1000000),
        };
    }
    /**
     * Mock deployment signature - kept for backward compatibility.
     * @deprecated Use deploy() instead.
     */
    async simulateDeployment(bytecode, options) {
        return this.deploy(bytecode, options);
    }
}
exports.ContractDeployer = ContractDeployer;
