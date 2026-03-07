export type Token<T> = string & {
    __type?: T;
};
export declare const createToken: <T>(id: string) => Token<T>;
export type Factory<T> = () => T;
export interface ProviderRecord {
    token: Token<unknown>;
    factory: Factory<unknown>;
}
