/**
 * Motionary - A lightweight, modular animation library
 * Main entry point
 */

import { AnimationController } from './core/AnimationController.js';
import { Registry } from './core/Registry.js';
import { TargetResolver } from './core/TargetResolver.js';
import { Lifecycle } from './core/Lifecycle.js';

// Import built-in triggers
import { load } from './triggers/load.js';
import { hover } from './triggers/hover.js';
import { click } from './triggers/click.js';
import { focus } from './triggers/focus.js';
import { intersection } from './triggers/intersection.js';
import { resize } from './triggers/resize.js';
import { keyboard } from './triggers/keyboard.js';
import { manual } from './triggers/manual.js';

// Built-in trigger registry
const builtInTriggers = {
  load,
  hover,
  click,
  focus,
  intersection,
  scroll: intersection, // alias
  resize,
  keyboard,
  manual
};

// Register built-in triggers
Object.entries(builtInTriggers).forEach(([name, trigger]) => {
  Registry.registerTrigger(name, trigger);
});

/**
 * Main animate function
 * @param {Object} options - Animation options
 * @param {string|Element|NodeList|Array} options.target - Target element(s)
 * @param {Object} options.effect - Effect definition with keyframes
 * @param {string|Object} [options.trigger] - Trigger type or config
 * @param {Object} [options.timing] - Timing options (duration, delay, easing, etc.)
 * @param {boolean} [options.autoStart=true] - Whether to auto-start the animation
 * @param {boolean} [options.respectReducedMotion=true] - Respect prefers-reduced-motion
 * @returns {AnimationController|Object} Animation controller or trigger-controlled object
 */
export function animate(options) {
  const {
    target,
    effect,
    trigger = 'manual',
    timing = {},
    autoStart = true,
    respectReducedMotion = true
  } = options;

  if (!target) {
    throw new Error('animate requires a target');
  }

  if (!effect) {
    throw new Error('animate requires an effect');
  }

  // Resolve effect if it's a string
  let effectDef = effect;
  if (typeof effect === 'string') {
    effectDef = Registry.getEffect(effect);
    if (!effectDef) {
      throw new Error(`Unknown effect: ${effect}`);
    }
  }

  // Create animation controller
  const controller = new AnimationController(target, effectDef, {
    timing,
    autoStart,
    respectReducedMotion
  });

  // Create the WAAPI animation
  controller.create();

  // Handle trigger
  let triggerConfig = trigger;
  if (typeof trigger === 'string') {
    triggerConfig = { type: trigger };
  }

  const triggerType = triggerConfig.type || 'manual';
  const triggerDef = Registry.getTrigger(triggerType);

  if (!triggerDef) {
    // If no trigger found and it's not manual, warn
    if (triggerType !== 'manual') {
      console.warn(`Unknown trigger: ${triggerType}. Animation will not auto-play.`);
    }
    // Auto-start for manual trigger
    if (autoStart && triggerType === 'manual') {
      controller.play();
    }
    return controller;
  }

  // Setup trigger
  const targets = Array.isArray(controller.target) ? controller.target : [controller.target];
  
  const cleanup = triggerDef.setup(targets, (element) => {
    // Create a per-element animation if needed
    if (element) {
      const elementController = new AnimationController(element, effectDef, {
        timing,
        autoStart: true,
        respectReducedMotion
      });
      elementController.create();
      elementController.play();
    } else {
      controller.play();
    }
  }, triggerConfig);

  // Store cleanup on controller
  if (cleanup && typeof cleanup === 'function') {
    controller._triggerCleanup = cleanup;
  }

  // Don't auto-play for triggered animations
  if (triggerType !== 'manual' && !autoStart) {
    controller.cancel();
  }

  return controller;
}

/**
 * Register a custom effect
 * @param {string} name - Effect name
 * @param {Object} definition - Effect definition
 */
export function registerEffect(name, definition) {
  return Registry.registerEffect(name, definition);
}

/**
 * Register a custom trigger
 * @param {string} name - Trigger name
 * @param {Object} definition - Trigger definition
 */
export function registerTrigger(name, definition) {
  return Registry.registerTrigger(name, definition);
}

/**
 * Get a registered effect
 * @param {string} name - Effect name
 * @returns {Object|null}
 */
export function getEffect(name) {
  return Registry.getEffect(name);
}

/**
 * Get a registered trigger
 * @param {string} name - Trigger name
 * @returns {Object|null}
 */
export function getTrigger(name) {
  return Registry.getTrigger(name);
}

/**
 * Set global reduced motion policy
 * @param {'disable'|'reduce'|'simplify'} policy
 */
export function setReducedMotionPolicy(policy) {
  // This can be expanded to globally control reduced motion behavior
  console.log(`Reduced motion policy set to: ${policy}`);
}

// Export core classes for advanced usage
export { AnimationController } from './core/AnimationController.js';
export { TargetResolver } from './core/TargetResolver.js';
export { Lifecycle } from './core/Lifecycle.js';
export { Registry } from './core/Registry.js';

// Export composition functions
export { sequence } from './composition/sequence.js';
export { parallel } from './composition/parallel.js';
export { stagger } from './composition/stagger.js';
export { chain } from './composition/chain.js';
export { group } from './composition/group.js';
export { timeline } from './composition/Timeline.js';

// Export physics module
export { spring, springFade, springScale, springSlide, animateSpring } from './physics/spring.js';
export { inertia, inertiaScroll, inertiaSwipe, animateInertia } from './physics/inertia.js';
export { snap, snapX, snapY, animateSnap } from './physics/snap.js';
export { motionPath, circularPath, figureEightPath, wavePath, animateMotionPath } from './physics/motionPath.js';

// Export plugins module
export { registerPlugin, getPlugin, unregisterPlugin, listPlugins, applyPlugins } from './plugins/index.js';
export { debugPlugin, performancePlugin, createCallbackPlugin, createEasingPlugin } from './plugins/index.js';

// Export gestures module
export { gesture, swipe, GestureRecognizer, GestureType } from './gestures/index.js';

// Export version
export const version = '1.0.0';

// Import composition functions for default export
import { sequence as seq } from './composition/sequence.js';
import { parallel as par } from './composition/parallel.js';
import { stagger as stag } from './composition/stagger.js';
import { chain as ch } from './composition/chain.js';
import { group as grp } from './composition/group.js';
import { timeline as tl } from './composition/Timeline.js';

// Import physics
import { spring, springFade, springScale, springSlide } from './physics/spring.js';
import { inertia, inertiaScroll, inertiaSwipe } from './physics/inertia.js';
import { snap, snapX, snapY } from './physics/snap.js';
import { motionPath, circularPath, figureEightPath, wavePath } from './physics/motionPath.js';

// Import plugins
import { registerPlugin, getPlugin, unregisterPlugin, listPlugins, applyPlugins } from './plugins/index.js';
import { debugPlugin, performancePlugin, createCallbackPlugin, createEasingPlugin } from './plugins/index.js';

// Import gestures
import { gesture, swipe, GestureRecognizer, GestureType } from './gestures/index.js';

// Default export
export default {
  animate,
  registerEffect,
  registerTrigger,
  getEffect,
  getTrigger,
  setReducedMotionPolicy,
  AnimationController,
  TargetResolver,
  Lifecycle,
  Registry,
  sequence: seq,
  parallel: par,
  stagger: stag,
  chain: ch,
  group: grp,
  timeline: tl,
  // Physics
  spring,
  springFade,
  springScale,
  springSlide,
  inertia,
  inertiaScroll,
  inertiaSwipe,
  snap,
  snapX,
  snapY,
  motionPath,
  circularPath,
  figureEightPath,
  wavePath,
  // Plugins
  registerPlugin,
  getPlugin,
  unregisterPlugin,
  listPlugins,
  applyPlugins,
  debugPlugin,
  performancePlugin,
  createCallbackPlugin,
  createEasingPlugin,
  // Gestures
  gesture,
  swipe,
  GestureRecognizer,
  GestureType,
  version
};
