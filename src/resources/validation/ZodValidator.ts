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
export class ZodValidator<T> implements Validator<T> {
  constructor(private schema: ZodLikeSchema<T>) {}

  validate(input: unknown): ValidationResult<T> {
    try {
      const value = this.schema.parse(input);
      return { success: true, value };
    } catch (err: unknown) {
      // Attempt to normalize zod-like error shapes, fall back to message
      const errors: ValidationError[] = [];
      const anyErr = err as any;
      if (anyErr && Array.isArray(anyErr.errors)) {
        for (const e of anyErr.errors) {
          errors.push({ path: e.path?.join?.('.') ?? e.path ?? undefined, message: e.message ?? String(e) });
        }
      } else if (anyErr && anyErr.message) {
        errors.push({ message: anyErr.message });
      } else {
        errors.push({ message: 'Validation failed' });
      }

      return { success: false, errors };
    }
  }

  /**
   * Convenience that mirrors the requirement: validate unknown input and return
   * either a `Resource` or `ValidationError[]`.
   */
  validateResource<TSpec>(input: unknown): Resource<TSpec> | ValidationError[] {
    const res = this.validate(input as unknown as TSpec);
    if (res.success) {
      return res.value as unknown as Resource<TSpec>;
    }
    return res.errors;
  }
}

export default ZodValidator;
