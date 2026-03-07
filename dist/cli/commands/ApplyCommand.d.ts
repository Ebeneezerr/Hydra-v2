import { Container } from '../../di/Container';
/**
 * ApplyCommand shows plan, prompts for confirmation, executes changes.
 */
export declare class ApplyCommand {
    execute(_configFile: string, autoApprove: boolean, _container: Container): Promise<void>;
}
