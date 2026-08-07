/**
 * Parallel Composition
 * Runs multiple animations simultaneously
 */

import { AnimationController } from '../core/AnimationController.js';

/**
 * Create parallel animations that play together
 * @param {Array} animations - Array of animation configs or controllers
 * @returns {Object} Parallel controller
 */
export function parallel(animations) {
  if (!Array.isArray(animations) || animations.length === 0) {
    throw new Error('Parallel requires a non-empty array of animations');
  }

  const controllers = [];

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

  return {
    /**
     * Play all animations simultaneously
     */
    play() {
      if (controllers.length === 0) {
        setupControllers();
      }
      controllers.forEach(c => c.play());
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
    },

    /**
     * Wait for all animations to finish
     */
    finished() {
      if (controllers.length === 0) {
        return Promise.resolve();
      }
      return Promise.all(controllers.map(c => c.finished().catch(() => {})));
    }
  };
}
