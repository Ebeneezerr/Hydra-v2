import { EngineEvent, EngineEventType } from './EngineEvent';
export type EventListener = (event: EngineEvent) => void;
/**
 * Simple event emitter for engine lifecycle events.
 */
export declare class EventEmitter {
    private listeners;
    /**
     * Subscribe to a specific event type or all events.
     */
    on(type: EngineEventType | 'all', listener: EventListener): void;
    /**
     * Unsubscribe from an event type.
     */
    off(type: EngineEventType | 'all', listener: EventListener): void;
    /**
     * Emit an event to all subscribers.
     */
    emit(event: EngineEvent): void;
    /**
     * Clear all listeners.
     */
    clear(): void;
}
