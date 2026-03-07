"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZodValidator = void 0;
/**
 * ZodValidator wraps a Zod-like schema and exposes `validate`.
 * On success returns `{ success: true, value }`.
 * On failure returns `{ success: false, errors }`.
 */
class ZodValidator {
    schema;
    constructor(schema) {
        this.schema = schema;
    }
    validate(input) {
        try {
            const value = this.schema.parse(input);
            return { success: true, value };
        }
        catch (err) {
            // Attempt to normalize zod-like error shapes, fall back to message
            const errors = [];
            const anyErr = err;
            if (anyErr && Array.isArray(anyErr.errors)) {
                for (const e of anyErr.errors) {
                    errors.push({ path: e.path?.join?.('.') ?? e.path ?? undefined, message: e.message ?? String(e) });
                }
            }
            else if (anyErr && anyErr.message) {
                errors.push({ message: anyErr.message });
            }
            else {
                errors.push({ message: 'Validation failed' });
            }
            return { success: false, errors };
        }
    }
    /**
     * Convenience that mirrors the requirement: validate unknown input and return
     * either a `Resource` or `ValidationError[]`.
     */
    validateResource(input) {
        const res = this.validate(input);
        if (res.success) {
            return res.value;
        }
        return res.errors;
    }
}
exports.ZodValidator = ZodValidator;
exports.default = ZodValidator;
