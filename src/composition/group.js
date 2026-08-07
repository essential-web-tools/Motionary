/**
 * Group Composition
 * Groups multiple animations for collective control
 */

import { AnimationController } from '../core/AnimationController.js';

/**
 * Create a group of animations for collective management
 * @param {Array} animations - Array of animation configs or controllers
 * @returns {Object} Group controller
 */
export function group(animations) {
  if (!Array.isArray(animations)) {
    throw new Error('Group requires an array of animations');
  }

  const controllers = [];

  // Process animations array
  const addAnimations = (items) => {
    items.forEach(item => {
      if (!item) return;
      
      if (item instanceof AnimationController) {
        controllers.push(item);
      } else if (item.controllers) {
        // It's a composition (sequence, parallel, stagger, etc.)
        item.controllers.forEach(c => controllers.push(c));
      } else if (item.target && item.effect) {
        const controller = new AnimationController(item.target, item.effect, item);
        controllers.push(controller);
      }
    });
  };

  addAnimations(animations);

  return {
    /**
     * Play all animations in group
     */
    play() {
      controllers.forEach(c => c.play());
      return this;
    },

    /**
     * Pause all animations in group
     */
    pause() {
      controllers.forEach(c => c.pause());
      return this;
    },

    /**
     * Resume all animations in group
     */
    resume() {
      controllers.forEach(c => c.resume());
      return this;
    },

    /**
     * Reverse all animations in group
     */
    reverse() {
      controllers.forEach(c => c.reverse());
      return this;
    },

    /**
     * Cancel all animations in group
     */
    cancel() {
      controllers.forEach(c => c.cancel());
      return this;
    },

    /**
     * Finish all animations in group
     */
    finish() {
      controllers.forEach(c => c.finish());
      return this;
    },

    /**
     * Destroy all animations in group
     */
    destroy() {
      controllers.forEach(c => c.destroy());
      controllers.length = 0;
      return this;
    },

    /**
     * Add more animations to group
     */
    add(...items) {
      addAnimations(items);
      return this;
    },

    /**
     * Remove a controller from group
     */
    remove(controller) {
      const index = controllers.indexOf(controller);
      if (index > -1) {
        controllers.splice(index, 1);
      }
      return this;
    },

    /**
     * Get all controllers
     */
    get controllers() {
      return [...controllers];
    },

    /**
     * Get number of animations in group
     */
    get length() {
      return controllers.length;
    },

    /**
     * Check if group is empty
     */
    isEmpty() {
      return controllers.length === 0;
    },

    /**
     * Clear all animations from group
     */
    clear() {
      controllers.forEach(c => c.destroy());
      controllers.length = 0;
      return this;
    }
  };
}
