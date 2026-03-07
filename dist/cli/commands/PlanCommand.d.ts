import { Container } from '../../di/Container';
/**
 * PlanCommand loads config, builds resource graph, and shows planned changes.
 */
export declare class PlanCommand {
    execute(_configFile: string, _container: Container): Promise<void>;
}
