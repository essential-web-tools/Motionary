/**
 * Stagger Composition
 * Applies animations with incremental delays
 */

import { AnimationController } from '../core/AnimationController.js';

/**
 * Create staggered animations with incremental delays
 * @param {Object} options - Stagger options
 * @param {string|Element|Array} options.target - Target elements
 * @param {Object} options.effect - Effect to apply
 * @param {number} options.delay - Delay between each element (ms)
 * @param {Object} options.timing - Timing options for the animation
 * @param {string} options.from - 'start' | 'end' | 'center' | 'random'
 * @returns {Object} Stagger controller
 */
export function stagger(options) {
  const {
    target,
    effect,
    delay = 100,
    timing = {},
    from = 'start'
  } = options;

  if (!target || !effect) {
    throw new Error('Stagger requires target and effect');
  }

  // Resolve targets
  let elements = [];
  if (typeof target === 'string') {
    elements = Array.from(document.querySelectorAll(target));
  } else if (target instanceof Element) {
    elements = [target];
  } else if (Array.isArray(target)) {
    elements = target.filter(el => el instanceof Element);
  } else if (target instanceof NodeList) {
    elements = Array.from(target);
  }

  if (elements.length === 0) {
    throw new Error('No valid target elements found for stagger');
  }

  // Calculate delays based on 'from' option
  const delays = new Map();
  
  if (from === 'start') {
    elements.forEach((el, i) => delays.set(el, i * delay));
  } else if (from === 'end') {
    elements.forEach((el, i) => delays.set(el, (elements.length - 1 - i) * delay));
  } else if (from === 'center') {
    const center = Math.floor(elements.length / 2);
    elements.forEach((el, i) => {
      const distanceFromCenter = Math.abs(i - center);
      delays.set(el, distanceFromCenter * delay);
    });
  } else if (from === 'random') {
    elements.forEach(el => {
      delays.set(el, Math.random() * delay * elements.length);
    });
  }

  // Create controllers with calculated delays
  const controllers = elements.map(element => {
    const elementDelay = delays.get(element);
    const elementTiming = { ...timing, delay: elementDelay };
    
    return new AnimationController(element, effect, { ...options, timing: elementTiming });
  });

  return {
    /**
     * Play all staggered animations
     */
    play() {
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
     * Get number of elements
     */
    get length() {
      return controllers.length;
    }
  };
}
