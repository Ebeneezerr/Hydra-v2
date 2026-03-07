import { ValidationResult } from './ValidationResult';
export interface Validator<T> {
    validate(input: unknown): ValidationResult<T>;
}
