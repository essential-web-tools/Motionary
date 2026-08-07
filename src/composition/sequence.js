/**
 * Sequence Composition
 * Runs animations one after another
 */

import { AnimationController } from '../core/AnimationController.js';

/**
 * Create a sequence of animations that play in order
 * @param {Array} animations - Array of animation configs or controllers
 * @returns {Object} Sequence controller
 */
export function sequence(animations) {
  if (!Array.isArray(animations) || animations.length === 0) {
    throw new Error('Sequence requires a non-empty array of animations');
  }

  const controllers = [];
  let currentIndex = 0;

  // Store controllers for manual control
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
      return Promise.resolve();
    }

    const controller = controllers[currentIndex];
    currentIndex++;

    return controller.play().finished().then(() => playNext());
  };

  return {
    /**
     * Play the sequence
     */
    play() {
      if (controllers.length === 0) {
        setupControllers();
      }
      playNext();
      return this;
    },

    /**
     * Pause all animations
     */
    pause() {
      controllers.forEach(c => c.pause());
      return this;
    },

    /**
     * Resume all animations
     */
    resume() {
      controllers.forEach(c => c.resume());
      return this;
    },

    /**
     * Cancel all animations
     */
    cancel() {
      controllers.forEach(c => c.cancel());
      currentIndex = 0;
      return this;
    },

    /**
     * Finish all animations
     */
    finish() {
      controllers.forEach(c => c.finish());
      return this;
    },

    /**
     * Destroy all animations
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
