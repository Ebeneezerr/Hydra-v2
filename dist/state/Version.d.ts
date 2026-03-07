export type Version = number & {
    readonly __brand: 'Version';
};
export declare const createVersion: (num: number) => Version;
export declare const INITIAL_VERSION: Version;
