"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressRenderer = void 0;
const chalk_1 = __importDefault(require("chalk"));
/**
 * ProgressRenderer displays progress with spinner and status.
 */
class ProgressRenderer {
    spinnerChars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
    spinnerIndex = 0;
    state = {
        total: 0,
        current: 0,
        operation: '',
    };
    /**
     * Update progress state.
     */
    update(state) {
        this.state = { ...this.state, ...state };
    }
    /**
     * Render current progress.
     */
    render() {
        const spinner = this.spinnerChars[this.spinnerIndex % this.spinnerChars.length];
        this.spinnerIndex++;
        if (this.state.total === 0) {
            return chalk_1.default.blue(`${spinner} ${this.state.operation}`);
        }
        const percent = Math.round((this.state.current / this.state.total) * 100);
        const bar = this.renderProgressBar(percent);
        return (chalk_1.default.blue(`${spinner}`) +
            ` [${bar}] ${percent}% ${chalk_1.default.dim(this.state.operation)}`);
    }
    /**
     * Render completion.
     */
    renderComplete() {
        return chalk_1.default.green('✓') + ` Completed: ${this.state.operation}`;
    }
    /**
     * Render failure.
     */
    renderError(message) {
        return chalk_1.default.red('✗') + ` Error: ${message}`;
    }
    /**
     * Render a simple progress bar.
     */
    renderProgressBar(percent) {
        const width = 20;
        const filled = Math.round((width * percent) / 100);
        const empty = width - filled;
        const bar = chalk_1.default.green('█'.repeat(filled)) + chalk_1.default.dim('░'.repeat(empty));
        return bar;
    }
}
exports.ProgressRenderer = ProgressRenderer;
