export interface ValidationIssue {
    code: string;
    message: string;
    severity: 'error' | 'warning' | 'info';
}
export interface ValidationSuccess {
    valid: true;
    issues: ValidationIssue[];
}
export interface ValidationFailure {
    valid: false;
    issues: ValidationIssue[];
}
export type ValidationResultType = ValidationSuccess | ValidationFailure;
