"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createInjectable = void 0;
const createInjectable = (token, factory) => ({
    token,
    factory
});
exports.createInjectable = createInjectable;
