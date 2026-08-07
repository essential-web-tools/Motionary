/**
 * Inertia Animation
 * Creates realistic inertia-based animations with momentum and friction
 */

import { AnimationController } from '../core/AnimationController.js';
import { resolveTarget } from '../core/TargetResolver.js';

/**
 * Default inertia configuration
 */
const DEFAULT_INERTIA_CONFIG = {
  velocity: 100, // pixels per second
  friction: 0.95,
  minVelocity: 0.1,
  duration: 2000
};

/**
 * Solve inertia physics
 * @param {Object} config - Inertia configuration
 * @returns {Array} Keyframes array simulating inertia motion
 */
function solveInertia(config) {
  const {
    velocity = DEFAULT_INERTIA_CONFIG.velocity,
    friction = DEFAULT_INERTIA_CONFIG.friction,
    minVelocity = DEFAULT_INERTIA_CONFIG.minVelocity,
    duration = DEFAULT_INERTIA_CONFIG.duration,
    from = 0,
    to = 1
  } = config;

  const keyframes = [];
  let position = from;
  let vel = velocity / 1000; // Convert to per-ms
  
  const range = to - from;
  const dt = 16.67; // ~60fps in ms
  let time = 0;
  
  while (Math.abs(vel) > minVelocity && time < duration) {
    const normalizedPos = (position - from) / range;
    keyframes.push({ offset: time / duration, value: normalizedPos });
    
    // Apply friction
    vel *= friction;
    position += vel * dt * range;
    time += dt;
  }
  
  // Ensure we end at final position
  keyframes.push({ offset: Math.min(time / duration, 1), value: to });
  
  return keyframes;
}

/**
 * Create an inertia animation effect
 * @param {Object} config - Inertia configuration
 * @param {number} [config.velocity=100] - Initial velocity (px/s)
 * @param {number} [config.friction=0.95] - Friction coefficient (0-1)
 * @param {number} [config.minVelocity=0.1] - Minimum velocity threshold
 * @param {number} [config.from=0] - Starting value
 * @param {number} [config.to=1] - Ending value
 * @param {string} [config.property='transform'] - CSS property to animate
 * @returns {Object} Effect definition with inertia-based keyframes
 */
export function inertia(config = {}) {
  const property = config.property || 'transform';
  const keyframes = solveInertia(config);
  
  const from = config.from ?? 0;
  const to = config.to ?? 1;
  const range = to - from;
  
  const finalKeyframes = keyframes.map(kf => ({
    offset: kf.offset,
    [property]: typeof kf.value === 'number' 
      ? (property === 'transform' 
          ? `translateX(${from + kf.value * range}px)` 
          : from + kf.value * range)
      : kf.value
  }));
  
  return {
    name: 'inertia',
    keyframes: finalKeyframes,
    timing: {
      duration: config.duration || DEFAULT_INERTIA_CONFIG.duration,
      easing: 'linear'
    }
  };
}

/**
 * Inertia-based scroll animation
 * @param {Object} config - Inertia configuration
 */
export function inertiaScroll(config = {}) {
  return inertia({ 
    ...config, 
    property: 'transform',
    from: config.from ?? 0,
    to: config.to ?? 100
  });
}

/**
 * Inertia-based swipe animation
 * @param {Object} config - Inertia configuration with direction
 */
export function inertiaSwipe(config = {}) {
  const { direction = 'x', distance = 100 } = config;
  
  return {
    name: 'inertiaSwipe',
    generator: () => {
      const keyframes = solveInertia({
        ...config,
        from: 0,
        to: 1
      });
      
      return keyframes.map(kf => {
        const dist = distance * kf.value;
        if (direction === 'y') {
          return { offset: kf.offset, transform: `translateY(${dist}px)` };
        }
        return { offset: kf.offset, transform: `translateX(${dist}px)` };
      });
    },
    timing: {
      duration: config.duration || DEFAULT_INERTIA_CONFIG.duration,
      easing: 'linear'
    }
  };
}

/**
 * Create an inertia animation controller directly
 * @param {Element|string|Array} target - Target element(s)
 * @param {Object} config - Inertia configuration
 * @returns {AnimationController} Animation controller
 */
export function animateInertia(target, config = {}) {
  const effect = inertia(config);
  const resolvedTargets = resolveTarget(target);
  
  const controllers = resolvedTargets.map(el => {
    let keyframes = effect.keyframes;
    
    if (effect.generator) {
      keyframes = effect.generator(el);
    }
    
    return new AnimationController(el, { keyframes }, {
      timing: effect.timing,
      autoStart: config.autoStart !== false
    });
  });
  
  return controllers.length === 1 ? controllers[0] : controllers;
}

export default inertia;
