/**
 * Chain Composition
 * Chains animations with automatic progression
 */

import { AnimationController } from '../core/AnimationController.js';

/**
 * Create a chain of animations where each triggers the next
 * Similar to sequence but with more control over transitions
 * @param {Array} animations - Array of animation configs
 * @returns {Object} Chain controller
 */
export function chain(animations) {
  if (!Array.isArray(animations) || animations.length === 0) {
    throw new Error('Chain requires a non-empty array of animations');
  }

  const controllers = [];
  let currentIndex = 0;
  let isComplete = false;

  const setupControllers = () => {
    animations.forEach(config => {
      if (config instanceof AnimationController) {
        controllers.push(config);
      } else if (config && config.target && config.effect) {
        const controller = new AnimationController(config.target, config.effect, config);
        controllers.push(controller);
      }
    });
  };

  const playNext = () => {
    if (currentIndex >= controllers.length) {
      isComplete = true;
      return Promise.resolve();
    }

    const controller = controllers[currentIndex];
    
    return controller.play().finished().then(() => {
      currentIndex++;
      return playNext();
    }).catch(() => {
      // Continue even if one fails
      currentIndex++;
      return playNext();
    });
  };

  return {
    /**
     * Start the chain
     */
    play() {
      if (controllers.length === 0) {
        setupControllers();
      }
      playNext();
      return this;
    },

    /**
     * Go to specific index in chain
     */
    goTo(index) {
      if (index < 0 || index >= controllers.length) {
        return this;
      }

      // Cancel current and previous
      for (let i = 0; i <= currentIndex; i++) {
        if (controllers[i]) controllers[i].cancel();
      }

      currentIndex = index;
      playNext();
      return this;
    },

    /**
     * Go to next animation in chain
     */
    next() {
      if (currentIndex < controllers.length) {
        this.goTo(currentIndex);
      }
      return this;
    },

    /**
     * Check if chain is complete
     */
    get isComplete() {
      return isComplete;
    },

    /**
     * Get current index
     */
    get currentIndex() {
      return currentIndex;
    },

    /**
     * Get total length
     */
    get length() {
      return controllers.length;
    },

    /**
     * Pause current animation
     */
    pause() {
      if (controllers[currentIndex]) {
        controllers[currentIndex].pause();
      }
      return this;
    },

    /**
     * Resume current animation
     */
    resume() {
      if (controllers[currentIndex]) {
        controllers[currentIndex].resume();
      }
      return this;
    },

    /**
     * Cancel entire chain
     */
    cancel() {
      controllers.forEach(c => c.cancel());
      currentIndex = 0;
      isComplete = false;
      return this;
    },

    /**
     * Finish entire chain
     */
    finish() {
      controllers.forEach(c => c.finish());
      currentIndex = controllers.length;
      isComplete = true;
      return this;
    },

    /**
     * Destroy entire chain
     */
    destroy() {
      controllers.forEach(c => c.destroy());
      controllers.length = 0;
      return this;
    },

    /**
     * Get all controllers
     */
    get controllers() {
      return [...controllers];
    }
  };
}
