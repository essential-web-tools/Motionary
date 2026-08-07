/**
 * Spring Physics Animation
 * Creates realistic spring-based animations using mass-spring-damper physics
 */

import { AnimationController } from '../core/AnimationController.js';
import { resolveTarget } from '../core/TargetResolver.js';

/**
 * Default spring configuration
 */
const DEFAULT_SPRING_CONFIG = {
  mass: 1,
  stiffness: 100,
  damping: 10,
  velocity: 0,
  restThreshold: 0.01,
  duration: 1000
};

/**
 * Solve spring physics using semi-implicit Euler integration
 * @param {Object} config - Spring configuration
 * @returns {Array} Keyframes array simulating spring motion
 */
function solveSpring(config) {
  const {
    mass = DEFAULT_SPRING_CONFIG.mass,
    stiffness = DEFAULT_SPRING_CONFIG.stiffness,
    damping = DEFAULT_SPRING_CONFIG.damping,
    velocity = DEFAULT_SPRING_CONFIG.velocity,
    restThreshold = DEFAULT_SPRING_CONFIG.restThreshold,
    duration = DEFAULT_SPRING_CONFIG.duration,
    from = 0,
    to = 1
  } = config;

  const keyframes = [];
  let position = from;
  let vel = velocity;
  const range = to - from;
  
  // Time step in seconds (60fps)
  const dt = 1 / 60;
  const totalSteps = Math.ceil(duration / 1000 * 60);
  
  for (let i = 0; i <= totalSteps; i++) {
    const time = i * dt * 1000;
    
    // Calculate acceleration: F = ma, F_spring = -kx, F_damper = -cv
    // a = (-kx - cv) / m
    const displacement = (position - to) / range;
    const springForce = -stiffness * displacement;
    const dampingForce = -damping * vel;
    const acceleration = (springForce + dampingForce) / mass;
    
    // Semi-implicit Euler integration
    vel += acceleration * dt;
    position += vel * dt * range;
    
    // Check if at rest
    if (Math.abs(vel) < restThreshold && Math.abs(displacement) < restThreshold) {
      position = to;
      keyframes.push({ offset: time / duration, value: position });
      break;
    }
    
    keyframes.push({ offset: time / duration, value: position });
  }
  
  // Ensure we end at the target
  if (keyframes[keyframes.length - 1].value !== to) {
    keyframes.push({ offset: 1, value: to });
  }
  
  return keyframes;
}

/**
 * Create a spring animation effect
 * @param {Object} config - Spring configuration
 * @param {number} [config.mass=1] - Mass of the object
 * @param {number} [config.stiffness=100] - Spring constant (stiffness)
 * @param {number} [config.damping=10] - Damping coefficient
 * @param {number} [config.velocity=0] - Initial velocity
 * @param {number} [config.from=0] - Starting value
 * @param {number} [config.to=1] - Ending value
 * @param {string} [config.property='opacity'] - CSS property to animate
 * @returns {Object} Effect definition with spring-based keyframes
 */
export function spring(config = {}) {
  const property = config.property || 'opacity';
  const keyframes = solveSpring(config);
  
  // Convert normalized values to actual property values
  const from = config.from ?? 0;
  const to = config.to ?? 1;
  const range = to - from;
  
  const finalKeyframes = keyframes.map(kf => ({
    offset: kf.offset,
    [property]: from + kf.value * range
  }));
  
  return {
    name: 'spring',
    keyframes: finalKeyframes,
    timing: {
      duration: config.duration || DEFAULT_SPRING_CONFIG.duration,
      easing: 'linear' // Spring uses linear easing, physics handles the curve
    }
  };
}

/**
 * Spring-based opacity animation
 * @param {Object} config - Spring configuration
 */
export function springFade(config = {}) {
  return spring({ ...config, property: 'opacity' });
}

/**
 * Spring-based scale animation
 * @param {Object} config - Spring configuration
 */
export function springScale(config = {}) {
  return spring({ 
    ...config, 
    property: 'transform',
    from: config.from ?? 0,
    to: config.to ?? 1
  });
}

/**
 * Spring-based slide animation
 * @param {Object} config - Spring configuration with x/y offsets
 */
export function springSlide(config = {}) {
  const { x = 0, y = 0, fromX = 0, fromY = 0 } = config;
  
  return {
    name: 'springSlide',
    generator: (element) => {
      const startX = fromX || 0;
      const startY = fromY || 0;
      const endX = x || 0;
      const endY = y || 0;
      
      const keyframes = solveSpring({
        ...config,
        from: 0,
        to: 1
      });
      
      return keyframes.map(kf => ({
        offset: kf.offset,
        transform: `translate(${startX + (endX - startX) * kf.value}px, ${startY + (endY - startY) * kf.value}px)`
      }));
    },
    timing: {
      duration: config.duration || DEFAULT_SPRING_CONFIG.duration,
      easing: 'linear'
    }
  };
}

/**
 * Create a spring animation controller directly
 * @param {Element|string|Array} target - Target element(s)
 * @param {Object} config - Spring configuration
 * @returns {AnimationController} Animation controller
 */
export function animateSpring(target, config = {}) {
  const effect = spring(config);
  const resolvedTargets = resolveTarget(target);
  
  const controllers = resolvedTargets.map(el => {
    let keyframes = effect.keyframes;
    
    // Use generator if available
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

export default spring;
