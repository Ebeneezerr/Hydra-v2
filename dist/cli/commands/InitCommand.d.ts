import { Container } from '../../di/Container';
/**
 * InitCommand initializes a new Hydra project.
 */
export declare class InitCommand {
    execute(projectName: string, _container: Container): Promise<void>;
}
