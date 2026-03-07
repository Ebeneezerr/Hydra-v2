import { Container } from '../../di/Container';
/**
 * StateCommand manages stored resource state (list, show, refresh).
 */
export declare class StateCommand {
    execute(subcommand: string | undefined, resourceName: string | undefined, _container: Container): Promise<void>;
    private list;
    private show;
    private refresh;
}
