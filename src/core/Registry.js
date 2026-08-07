/**
 * Registry for custom effects and triggers
 * Allows extending the library without modifying core
 */

const effectRegistry = new Map();
const triggerRegistry = new Map();

export const Registry = {
  /**
   * Register a custom effect
   * @param {string} name - Effect name
   * @param {Object} definition - Effect definition with keyframes
   */
  registerEffect(name, definition) {
    if (!name || typeof name !== 'string') {
      throw new Error('Effect name must be a non-empty string');
    }
    if (!definition || !definition.keyframes) {
      throw new Error('Effect definition must include keyframes');
    }
    effectRegistry.set(name, definition);
    return this;
  },

  /**
   * Get a registered effect
   * @param {string} name
   * @returns {Object|null}
   */
  getEffect(name) {
    return effectRegistry.get(name) || null;
  },

  /**
   * Check if effect is registered
   * @param {string} name
   * @returns {boolean}
   */
  hasEffect(name) {
    return effectRegistry.has(name);
  },

  /**
   * Register a custom trigger
   * @param {string} name - Trigger name
   * @param {Object} definition - Trigger definition
   */
  registerTrigger(name, definition) {
    if (!name || typeof name !== 'string') {
      throw new Error('Trigger name must be a non-empty string');
    }
    if (!definition || typeof definition.setup !== 'function') {
      throw new Error('Trigger definition must include setup function');
    }
    triggerRegistry.set(name, definition);
    return this;
  },

  /**
   * Get a registered trigger
   * @param {string} name
   * @returns {Object|null}
   */
  getTrigger(name) {
    return triggerRegistry.get(name) || null;
  },

  /**
   * Check if trigger is registered
   * @param {string} name
   * @returns {boolean}
   */
  hasTrigger(name) {
    return triggerRegistry.has(name);
  },

  /**
   * List all registered effects
   * @returns {string[]}
   */
  listEffects() {
    return Array.from(effectRegistry.keys());
  },

  /**
   * List all registered triggers
   * @returns {string[]}
   */
  listTriggers() {
    return Array.from(triggerRegistry.keys());
  },

  /**
   * Clear all registrations (useful for testing)
   */
  clear() {
    effectRegistry.clear();
    triggerRegistry.clear();
    return this;
  }
};
