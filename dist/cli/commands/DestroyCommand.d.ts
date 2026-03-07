import { Container } from '../../di/Container';
/**
 * DestroyCommand removes all managed resources.
 */
export declare class DestroyCommand {
    execute(resourceName: string | undefined, _container: Container): Promise<void>;
}
