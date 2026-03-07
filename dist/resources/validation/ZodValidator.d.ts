import { ValidationResult, ValidationError } from './ValidationResult';
import { Validator } from './Validator';
import { Resource } from '../Resource';
/**
 * Minimal Zod-like schema interface used to avoid a hard dependency on zod.
 * Real zod schemas have a `parse` method which throws on failure.
 */
export type ZodLikeSchema<T> = {
    parse: (input: unknown) => T;
};
/**
 * ZodValidator wraps a Zod-like schema and exposes `validate`.
 * On success returns `{ success: true, value }`.
 * On failure returns `{ success: false, errors }`.
 */
export declare class ZodValidator<T> implements Validator<T> {
    private schema;
    constructor(schema: ZodLikeSchema<T>);
    validate(input: unknown): ValidationResult<T>;
    /**
     * Convenience that mirrors the requirement: validate unknown input and return
     * either a `Resource` or `ValidationError[]`.
     */
    validateResource<TSpec>(input: unknown): Resource<TSpec> | ValidationError[];
}
export default ZodValidator;
