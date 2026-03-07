export interface ValidationError {
    path?: string;
    message: string;
}
export type ValidationSuccess<T> = {
    success: true;
    value: T;
};
export type ValidationFailure = {
    success: false;
    errors: ValidationError[];
};
export type ValidationResult<T> = ValidationSuccess<T> | ValidationFailure;
