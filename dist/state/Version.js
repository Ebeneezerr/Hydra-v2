"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INITIAL_VERSION = exports.createVersion = void 0;
const createVersion = (num) => {
    if (!Number.isInteger(num) || num < 0) {
        throw new Error(`Version must be non-negative integer, got ${num}`);
    }
    return num;
};
exports.createVersion = createVersion;
exports.INITIAL_VERSION = (0, exports.createVersion)(0);
