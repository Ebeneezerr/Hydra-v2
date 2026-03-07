export interface Metadata {
    name: string;
    namespace?: string;
    labels?: Record<string, string>;
    annotations?: Record<string, string>;
}
export declare const MAX_LABEL_KEY_LENGTH = 63;
export declare const MAX_LABEL_VALUE_LENGTH = 63;
