/**
 * InteractivePrompts handles user input for CLI decisions.
 */
export declare class InteractivePrompts {
    /**
     * Ask user for yes/no confirmation.
     */
    confirm(message: string): Promise<boolean>;
    /**
     * Display a message.
     */
    info(message: string): void;
    /**
     * Display a warning.
     */
    warn(message: string): void;
    /**
     * Display an error.
     */
    error(message: string): void;
    /**
     * Display a success message.
     */
    success(message: string): void;
}
