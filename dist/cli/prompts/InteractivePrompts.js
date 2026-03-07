"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InteractivePrompts = void 0;
const chalk_1 = __importDefault(require("chalk"));
/**
 * InteractivePrompts handles user input for CLI decisions.
 */
class InteractivePrompts {
    /**
     * Ask user for yes/no confirmation.
     */
    async confirm(message) {
        return new Promise((resolve) => {
            process.stdout.write(chalk_1.default.yellow(`${message} (y/n): `));
            process.stdin.once('data', (data) => {
                const answer = data.toString().trim().toLowerCase();
                resolve(answer === 'y' || answer === 'yes');
            });
        });
    }
    /**
     * Display a message.
     */
    info(message) {
        console.log(chalk_1.default.cyan('ℹ') + ' ' + message);
    }
    /**
     * Display a warning.
     */
    warn(message) {
        console.log(chalk_1.default.yellow('⚠') + ' ' + message);
    }
    /**
     * Display an error.
     */
    error(message) {
        console.log(chalk_1.default.red('✗') + ' ' + message);
    }
    /**
     * Display a success message.
     */
    success(message) {
        console.log(chalk_1.default.green('✓') + ' ' + message);
    }
}
exports.InteractivePrompts = InteractivePrompts;
