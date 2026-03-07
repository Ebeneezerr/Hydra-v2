"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventEmitter = void 0;
/**
 * Simple event emitter for engine lifecycle events.
 */
class EventEmitter {
    listeners = new Map();
    /**
     * Subscribe to a specific event type or all events.
     */
    on(type, listener) {
        if (!this.listeners.has(type)) {
            this.listeners.set(type, []);
        }
        this.listeners.get(type).push(listener);
    }
    /**
     * Unsubscribe from an event type.
     */
    off(type, listener) {
        const list = this.listeners.get(type);
        if (list) {
            const idx = list.indexOf(listener);
            if (idx !== -1) {
                list.splice(idx, 1);
            }
        }
    }
    /**
     * Emit an event to all subscribers.
     */
    emit(event) {
        const typeListeners = this.listeners.get(event.type) || [];
        const allListeners = this.listeners.get('all') || [];
        for (const listener of [...typeListeners, ...allListeners]) {
            listener(event);
        }
    }
    /**
     * Clear all listeners.
     */
    clear() {
        this.listeners.clear();
    }
}
exports.EventEmitter = EventEmitter;
