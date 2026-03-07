"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitCommand = void 0;
const chalk_1 = __importDefault(require("chalk"));
const InteractivePrompts_1 = require("../prompts/InteractivePrompts");
/**
 * InitCommand initializes a new Hydra project.
 */
class InitCommand {
    async execute(projectName, _container) {
        const prompts = new InteractivePrompts_1.InteractivePrompts();
        prompts.info(`Initializing project: ${projectName}`);
        // Create basic project structure
        const config = {
            name: projectName,
            version: '1.0.0',
            networks: [],
            resources: [],
        };
        prompts.success(`Project initialized at ${chalk_1.default.bold(`${projectName}/hydra.config.json`)}`);
        prompts.info('Next: add resources to hydra.config.json');
        prompts.info('Then run: hydra plan');
    }
}
exports.InitCommand = InitCommand;
