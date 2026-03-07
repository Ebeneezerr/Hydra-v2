"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FoundryDeployer = void 0;
const child_process_1 = require("child_process");
/**
 * FoundryDeployer handles contract deployment using Foundry's Forge CLI.
 */
class FoundryDeployer {
    /**
     * Deploy a contract using Foundry's forge create command.
     */
    async deploy(options) {
        const { sourcePath, contractName, rpcUrl, privateKey, constructorArgs = [], chainId, } = options;
        // Build forge create command
        const args = [
            'create',
            '--rpc-url', rpcUrl,
            '--private-key', privateKey,
            sourcePath + ':' + contractName,
        ];
        // Add constructor args if provided
        if (constructorArgs.length > 0) {
            args.push('--constructor-args');
            args.push(...constructorArgs);
        }
        // Add chain ID if specified
        if (chainId) {
            args.push('--chain-id', chainId.toString());
        }
        return new Promise((resolve, reject) => {
            const forge = (0, child_process_1.spawn)('forge', args, {
                stdio: ['pipe', 'pipe', 'pipe'],
                cwd: process.cwd(),
            });
            let stdout = '';
            let stderr = '';
            forge.stdout.on('data', (data) => {
                stdout += data.toString();
            });
            forge.stderr.on('data', (data) => {
                stderr += data.toString();
            });
            forge.on('close', (code) => {
                if (code === 0) {
                    // Parse the output to extract deployment info
                    const result = this.parseForgeOutput(stdout);
                    if (result) {
                        resolve(result);
                    }
                    else {
                        reject(new Error('Failed to parse Forge deployment output'));
                    }
                }
                else {
                    reject(new Error(`Forge deployment failed: ${stderr}`));
                }
            });
            forge.on('error', (error) => {
                reject(new Error(`Failed to execute forge: ${error.message}`));
            });
        });
    }
    /**
     * Parse Forge deployment output to extract deployment result.
     */
    parseForgeOutput(output) {
        // Forge output typically looks like:
        // Deployer: 0x...
        // Deployed to: 0x...
        // Transaction hash: 0x...
        const deployedToMatch = output.match(/Deployed to:\s*(0x[a-fA-F0-9]+)/);
        const txHashMatch = output.match(/Transaction hash:\s*(0x[a-fA-F0-9]+)/);
        if (deployedToMatch && txHashMatch) {
            return {
                deploymentAddress: deployedToMatch[1],
                transactionHash: txHashMatch[1],
                blockNumber: 0, // Would need to query this separately
            };
        }
        return null;
    }
    /**
     * Verify that Forge is installed and available.
     */
    async verifyForgeInstallation() {
        return new Promise((resolve) => {
            const forge = (0, child_process_1.spawn)('forge', ['--version'], {
                stdio: 'pipe',
            });
            forge.on('close', (code) => {
                resolve(code === 0);
            });
            forge.on('error', () => {
                resolve(false);
            });
        });
    }
}
exports.FoundryDeployer = FoundryDeployer;
