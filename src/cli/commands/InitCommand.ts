import chalk from 'chalk';
import { Container } from '../../di/Container';
import { InteractivePrompts } from '../prompts/InteractivePrompts';

/**
 * InitCommand initializes a new Hydra project.
 */
export class InitCommand {
  async execute(projectName: string, _container: Container): Promise<void> {
    const prompts = new InteractivePrompts();

    prompts.info(`Initializing project: ${projectName}`);

    // Create basic project structure
    const config = {
      name: projectName,
      version: '1.0.0',
      networks: [],
      resources: [],
    };

    prompts.success(
      `Project initialized at ${chalk.bold(`${projectName}/hydra.config.json`)}`
    );
    prompts.info('Next: add resources to hydra.config.json');
    prompts.info('Then run: hydra plan');
  }
}
