import { EngineEvent, EngineEventType } from './EngineEvent';

export type EventListener = (event: EngineEvent) => void;

/**
 * Simple event emitter for engine lifecycle events.
 */
export class EventEmitter {
  private listeners: Map<EngineEventType | 'all', EventListener[]> = new Map();

  /**
   * Subscribe to a specific event type or all events.
   */
  on(type: EngineEventType | 'all', listener: EventListener): void {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, []);
    }
    this.listeners.get(type)!.push(listener);
  }

  /**
   * Unsubscribe from an event type.
   */
  off(type: EngineEventType | 'all', listener: EventListener): void {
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
  emit(event: EngineEvent): void {
    const typeListeners = this.listeners.get(event.type) || [];
    const allListeners = this.listeners.get('all') || [];

    for (const listener of [...typeListeners, ...allListeners]) {
      listener(event);
    }
  }

  /**
   * Clear all listeners.
   */
  clear(): void {
    this.listeners.clear();
  }
}
