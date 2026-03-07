#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const Container_1 = require("../di/Container");
const InitCommand_1 = require("./commands/InitCommand");
const PlanCommand_1 = require("./commands/PlanCommand");
const ApplyCommand_1 = require("./commands/ApplyCommand");
const DestroyCommand_1 = require("./commands/DestroyCommand");
const StateCommand_1 = require("./commands/StateCommand");
const program = new commander_1.Command();
// Initialize DI container
const container = new Container_1.Container();
program
    .name('hydra')
    .description('Declarative infrastructure framework for EVM blockchains')
    .version('0.1.0', '-v, --version');
/**
 * Init command
 */
program
    .command('init [project-name]')
    .description('Initialize a new Hydra project')
    .action(async (projectName) => {
    const name = projectName || 'hydra-project';
    const cmd = new InitCommand_1.InitCommand();
    try {
        await cmd.execute(name, container);
    }
    catch (err) {
        console.error(chalk_1.default.red('Error:'), err instanceof Error ? err.message : err);
        process.exit(1);
    }
});
/**
 * Plan command
 */
program
    .command('plan [config-file]')
    .description('Show planned changes without applying them')
    .option('-c, --config <file>', 'Config file', 'hydra.config.json')
    .action(async (configFile, _options) => {
    const config = configFile || 'hydra.config.json';
    const cmd = new PlanCommand_1.PlanCommand();
    try {
        await cmd.execute(config, container);
    }
    catch (err) {
        console.error(chalk_1.default.red('Error:'), err instanceof Error ? err.message : err);
        process.exit(1);
    }
});
/**
 * Apply command
 */
program
    .command('apply [config-file]')
    .description('Apply planned changes to infrastructure')
    .option('-c, --config <file>', 'Config file', 'hydra.config.json')
    .option('--auto-approve', 'Skip confirmation prompt')
    .action(async (configFile, options) => {
    const config = configFile || 'hydra.config.json';
    const cmd = new ApplyCommand_1.ApplyCommand();
    try {
        await cmd.execute(config, options.autoApprove || false, container);
    }
    catch (err) {
        console.error(chalk_1.default.red('Error:'), err instanceof Error ? err.message : err);
        process.exit(1);
    }
});
/**
 * Destroy command
 */
program
    .command('destroy [resource-name]')
    .description('Permanently delete a managed resource')
    .action(async (resourceName) => {
    const cmd = new DestroyCommand_1.DestroyCommand();
    try {
        await cmd.execute(resourceName, container);
    }
    catch (err) {
        console.error(chalk_1.default.red('Error:'), err instanceof Error ? err.message : err);
        process.exit(1);
    }
});
/**
 * State command (with subcommands)
 */
const stateCmd = program
    .command('state [subcommand] [resource-name]')
    .description('Manage stored resource state');
stateCmd.action(async (subcommand, resourceName) => {
    const cmd = new StateCommand_1.StateCommand();
    try {
        await cmd.execute(subcommand, resourceName, container);
    }
    catch (err) {
        console.error(chalk_1.default.red('Error:'), err instanceof Error ? err.message : err);
        process.exit(1);
    }
});
// Help for state subcommands
program
    .command('state:list')
    .description('List all stored resources')
    .action(async () => {
    const cmd = new StateCommand_1.StateCommand();
    try {
        await cmd.execute('list', undefined, container);
    }
    catch (err) {
        console.error(chalk_1.default.red('Error:'), err instanceof Error ? err.message : err);
        process.exit(1);
    }
});
program
    .command('state:show <resource-name>')
    .description('Show state of a specific resource')
    .action(async (resourceName) => {
    const cmd = new StateCommand_1.StateCommand();
    try {
        await cmd.execute('show', resourceName, container);
    }
    catch (err) {
        console.error(chalk_1.default.red('Error:'), err instanceof Error ? err.message : err);
        process.exit(1);
    }
});
program
    .command('state:refresh')
    .description('Refresh state from on-chain sources')
    .action(async () => {
    const cmd = new StateCommand_1.StateCommand();
    try {
        await cmd.execute('refresh', undefined, container);
    }
    catch (err) {
        console.error(chalk_1.default.red('Error:'), err instanceof Error ? err.message : err);
        process.exit(1);
    }
});
// Parse and run
program.parse(process.argv);
// Show help if no command given
if (process.argv.length < 3) {
    program.outputHelp();
}
