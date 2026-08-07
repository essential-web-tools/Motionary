/**
 * Lifecycle Event Manager
 * Handles animation lifecycle events
 */

export class Lifecycle {
  constructor(animation) {
    this.animation = animation;
    this.listeners = new Map();
  }

  /**
   * Attach event listener
   * @param {string} event - Event name (play, pause, finish, cancel, etc.)
   * @param {Function} callback
   */
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
    return this;
  }

  /**
   * Remove event listener
   * @param {string} event
   * @param {Function} callback
   */
  off(event, callback) {
    if (!this.listeners.has(event)) return this;
    
    const callbacks = this.listeners.get(event);
    const index = callbacks.indexOf(callback);
    if (index > -1) {
      callbacks.splice(index, 1);
    }
    return this;
  }

  /**
   * Emit event
   * @param {string} event
   * @param {*} data
   */
  emit(event, data) {
    if (!this.listeners.has(event)) return this;

    const callbacks = this.listeners.get(event);
    callbacks.forEach(callback => {
      try {
        callback({ type: event, data, animation: this.animation });
      } catch (e) {
        console.error(`Error in lifecycle callback for ${event}:`, e);
      }
    });
    return this;
  }

  /**
   * Destroy and cleanup
   */
  destroy() {
    this.listeners.clear();
    return this;
  }
}
