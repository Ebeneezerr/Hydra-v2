#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { Container } from '../di/Container';
import { InitCommand } from './commands/InitCommand';
import { PlanCommand } from './commands/PlanCommand';
import { ApplyCommand } from './commands/ApplyCommand';
import { DestroyCommand } from './commands/DestroyCommand';
import { StateCommand } from './commands/StateCommand';

const program = new Command();

// Initialize DI container
const container = new Container();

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
  .action(async (projectName: string | undefined) => {
    const name = projectName || 'hydra-project';
    const cmd = new InitCommand();
    try {
      await cmd.execute(name, container);
    } catch (err) {
      console.error(chalk.red('Error:'), err instanceof Error ? err.message : err);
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
  .action(async (configFile: string | undefined, _options: any) => {
    const config = configFile || 'hydra.config.json';
    const cmd = new PlanCommand();
    try {
      await cmd.execute(config, container);
    } catch (err) {
      console.error(chalk.red('Error:'), err instanceof Error ? err.message : err);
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
  .action(async (configFile: string | undefined, options: any) => {
    const config = configFile || 'hydra.config.json';
    const cmd = new ApplyCommand();
    try {
      await cmd.execute(config, options.autoApprove || false, container);
    } catch (err) {
      console.error(chalk.red('Error:'), err instanceof Error ? err.message : err);
      process.exit(1);
    }
  });

/**
 * Destroy command
 */
program
  .command('destroy [resource-name]')
  .description('Permanently delete a managed resource')
  .action(async (resourceName: string | undefined) => {
    const cmd = new DestroyCommand();
    try {
      await cmd.execute(resourceName, container);
    } catch (err) {
      console.error(chalk.red('Error:'), err instanceof Error ? err.message : err);
      process.exit(1);
    }
  });

/**
 * State command (with subcommands)
 */
const stateCmd = program
  .command('state [subcommand] [resource-name]')
  .description('Manage stored resource state');

stateCmd.action(async (subcommand: string | undefined, resourceName: string | undefined) => {
  const cmd = new StateCommand();
  try {
    await cmd.execute(subcommand, resourceName, container);
  } catch (err) {
    console.error(chalk.red('Error:'), err instanceof Error ? err.message : err);
    process.exit(1);
  }
});

// Help for state subcommands
program
  .command('state:list')
  .description('List all stored resources')
  .action(async () => {
    const cmd = new StateCommand();
    try {
      await cmd.execute('list', undefined, container);
    } catch (err) {
      console.error(chalk.red('Error:'), err instanceof Error ? err.message : err);
      process.exit(1);
    }
  });

program
  .command('state:show <resource-name>')
  .description('Show state of a specific resource')
  .action(async (resourceName: string) => {
    const cmd = new StateCommand();
    try {
      await cmd.execute('show', resourceName, container);
    } catch (err) {
      console.error(chalk.red('Error:'), err instanceof Error ? err.message : err);
      process.exit(1);
    }
  });

program
  .command('state:refresh')
  .description('Refresh state from on-chain sources')
  .action(async () => {
    const cmd = new StateCommand();
    try {
      await cmd.execute('refresh', undefined, container);
    } catch (err) {
      console.error(chalk.red('Error:'), err instanceof Error ? err.message : err);
      process.exit(1);
    }
  });

// Parse and run
program.parse(process.argv);

// Show help if no command given
if (process.argv.length < 3) {
  program.outputHelp();
}
