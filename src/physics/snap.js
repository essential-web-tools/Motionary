/**
 * Snapping Animation
 * Creates snap-to-grid/position animations with spring-like behavior
 */

import { AnimationController } from '../core/AnimationController.js';
import { resolveTarget } from '../core/TargetResolver.js';

/**
 * Default snap configuration
 */
const DEFAULT_SNAP_CONFIG = {
  snapPoints: [0, 50, 100],
  snapThreshold: 10,
  stiffness: 150,
  damping: 15,
  duration: 800
};

/**
 * Find the nearest snap point
 * @param {number} value - Current value
 * @param {Array<number>} snapPoints - Available snap points
 * @returns {number} Nearest snap point
 */
function findNearestSnap(value, snapPoints) {
  return snapPoints.reduce((nearest, point) => {
    return Math.abs(value - point) < Math.abs(nearest - point) ? point : nearest;
  }, snapPoints[0]);
}

/**
 * Solve snap physics using spring dynamics
 * @param {Object} config - Snap configuration
 * @returns {Array} Keyframes array
 */
function solveSnap(config) {
  const {
    snapPoints = DEFAULT_SNAP_CONFIG.snapPoints,
    snapThreshold = DEFAULT_SNAP_CONFIG.snapThreshold,
    stiffness = DEFAULT_SNAP_CONFIG.stiffness,
    damping = DEFAULT_SNAP_CONFIG.damping,
    from = 0,
    to = 1,
    duration = DEFAULT_SNAP_CONFIG.duration
  } = config;

  const keyframes = [];
  let position = from;
  let vel = 0;
  
  // Find target snap point
  const normalizedFrom = from;
  const normalizedTo = findNearestSnap(to, snapPoints.map(p => p / 100));
  const range = 1;
  
  const dt = 1 / 60;
  const totalSteps = Math.ceil(duration / 1000 * 60);
  
  for (let i = 0; i <= totalSteps; i++) {
    const time = i * dt * 1000;
    
    const displacement = position - normalizedTo;
    const springForce = -stiffness * displacement;
    const dampingForce = -damping * vel;
    const acceleration = springForce + dampingForce;
    
    vel += acceleration * dt;
    position += vel * dt;
    
    // Clamp and check if snapped
    if (Math.abs(displacement) < snapThreshold / 100 && Math.abs(vel) < 0.01) {
      position = normalizedTo;
      keyframes.push({ offset: time / duration, value: position });
      break;
    }
    
    keyframes.push({ offset: time / duration, value: Math.max(0, Math.min(1, position)) });
  }
  
  // Ensure we end at snap point
  if (keyframes[keyframes.length - 1].value !== normalizedTo) {
    keyframes.push({ offset: 1, value: normalizedTo });
  }
  
  return keyframes;
}

/**
 * Create a snap animation effect
 * @param {Object} config - Snap configuration
 * @param {Array<number>} [config.snapPoints=[0, 50, 100]] - Snap points (0-100 scale)
 * @param {number} [config.snapThreshold=10] - Threshold for snapping
 * @param {number} [config.stiffness=150] - Spring stiffness
 * @param {number} [config.damping=15] - Damping coefficient
 * @param {string} [config.property='transform'] - CSS property to animate
 * @param {string} [config.axis='x'] - Axis to snap on ('x' or 'y')
 * @returns {Object} Effect definition
 */
export function snap(config = {}) {
  const { 
    snapPoints = DEFAULT_SNAP_CONFIG.snapPoints,
    axis = 'x',
    property = 'transform'
  } = config;
  
  const keyframes = solveSnap({ ...config, from: 0, to: config.to ?? 1 });
  
  return {
    name: 'snap',
    generator: (element, currentPos = 0) => {
      const normalizedCurrent = currentPos / 100;
      const targetSnap = findNearestSnap(normalizedCurrent, snapPoints.map(p => p / 100));
      
      const animatedKeyframes = solveSnap({
        ...config,
        from: normalizedCurrent,
        to: targetSnap
      });
      
      return animatedKeyframes.map(kf => {
        const value = kf.value * 100;
        if (axis === 'y') {
          return { offset: kf.offset, transform: `translateY(${value}px)` };
        }
        return { offset: kf.offset, transform: `translateX(${value}px)` };
      });
    },
    timing: {
      duration: config.duration || DEFAULT_SNAP_CONFIG.duration,
      easing: 'linear'
    }
  };
}

/**
 * Horizontal snap animation
 * @param {Object} config - Snap configuration
 */
export function snapX(config = {}) {
  return snap({ ...config, axis: 'x' });
}

/**
 * Vertical snap animation
 * @param {Object} config - Snap configuration
 */
export function snapY(config = {}) {
  return snap({ ...config, axis: 'y' });
}

/**
 * Create a snap animation controller directly
 * @param {Element|string|Array} target - Target element(s)
 * @param {Object} config - Snap configuration
 * @returns {AnimationController} Animation controller
 */
export function animateSnap(target, config = {}) {
  const effect = snap(config);
  const resolvedTargets = resolveTarget(target);
  
  const controllers = resolvedTargets.map(el => {
    let keyframes = effect.keyframes;
    
    if (effect.generator) {
      // Get current position from computed style
      const computed = window.getComputedStyle(el);
      const matrix = new DOMMatrix(computed.transform);
      const currentPos = config.axis === 'y' ? matrix.m42 : matrix.m41;
      keyframes = effect.generator(el, currentPos);
    }
    
    return new AnimationController(el, { keyframes }, {
      timing: effect.timing,
      autoStart: config.autoStart !== false
    });
  });
  
  return controllers.length === 1 ? controllers[0] : controllers;
}

export default snap;
