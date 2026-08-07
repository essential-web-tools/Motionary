/**
 * Timeline - Declarative Animation Sequencing
 * 
 * Provides a fluent API for creating complex animation timelines:
 * 
 * timeline()
 *   .to(".box", { effect: fadeIn, timing: { duration: 500 } })
 *   .wait(200)
 *   .to(".text", { effect: slideUp, timing: { duration: 300 } })
 *   .from(".image", { effect: scaleIn, timing: { duration: 400 } })
 *   .play();
 */

import { AnimationController } from '../core/AnimationController.js';
import { resolveTarget } from '../core/TargetResolver.js';

/**
 * Timeline step types
 */
const StepType = {
  TO: 'to',
  FROM: 'from',
  WAIT: 'wait',
  LABEL: 'label',
  PARALLEL: 'parallel',
  STAGGER: 'stagger'
};

/**
 * Create a new Timeline instance
 * @param {Object} options - Timeline options
 * @param {number} [options.defaultDuration=1000] - Default duration for animations in ms
 * @param {string} [options.defaultEasing='ease'] - Default easing function
 * @returns {Timeline} Timeline instance with fluent API
 */
export function timeline(options = {}) {
  const defaultDuration = options.defaultDuration || 1000;
  const defaultEasing = options.defaultEasing || 'ease';
  
  // Internal state
  const steps = [];
  let labels = {};
  let isPlaying = false;
  let isPaused = false;
  let currentTime = 0;
  let animationControllers = [];
  let currentLabel = null;
  
  /**
   * Calculate the start time for a new step
   * @returns {number} Start time in ms from timeline beginning
   */
  function getStartTime() {
    if (steps.length === 0) return 0;
    
    const lastStep = steps[steps.length - 1];
    let startTime = lastStep.startTime + (lastStep.duration || 0);
    
    // Apply label offset if there's a current label
    if (currentLabel && labels[currentLabel] !== undefined) {
      startTime = Math.max(startTime, labels[currentLabel]);
    }
    
    return startTime;
  }
  
  /**
   * Add a step to the timeline
   */
  function addStep(step) {
    steps.push(step);
    return api;
  }
  
  /**
   * Play all animations in the timeline
   * @returns {Promise} Promise that resolves when all animations complete
   */
  function play() {
    if (isPlaying) {
      // Restart if already playing
      destroy();
    }
    
    isPlaying = true;
    isPaused = false;
    animationControllers = [];
    
    // Build and schedule all animations
    const promises = steps.map((step, index) => {
      if (step.type === StepType.WAIT) {
        // Wait steps are handled by timing offsets
        return Promise.resolve();
      }
      
      if (step.type === StepType.LABEL) {
        // Labels are markers, not animations
        return Promise.resolve();
      }
      
      try {
        const config = {
          target: step.target,
          effect: step.effect,
          trigger: 'manual',
          timing: {
            delay: step.startTime,
            duration: step.duration || defaultDuration,
            easing: step.easing || defaultEasing,
            fill: step.fill || 'both',
            ...step.timing
          }
        };
        
        // Handle 'from' animations by reversing keyframes
        if (step.type === StepType.FROM) {
          config.reverse = true;
        }
        
        const controller = new AnimationController(config.target, config.effect, config);
        animationControllers.push(controller);
        
        // Start the animation immediately (it will wait due to delay)
        controller.play();
        
        return controller.finished();
      } catch (error) {
        console.error('Timeline error:', error);
        return Promise.resolve();
      }
    });
    
    // Return promise that resolves when all animations finish
    return Promise.all(promises).then(() => {
      isPlaying = false;
      return api;
    });
  }
  
  /**
   * Pause the timeline
   * @returns {Timeline} Timeline instance for chaining
   */
  function pause() {
    if (!isPlaying || isPaused) return api;
    
    isPaused = true;
    animationControllers.forEach(controller => {
      try {
        controller.pause();
      } catch (e) {
        // Ignore errors during pause
      }
    });
    
    return api;
  }
  
  /**
   * Resume a paused timeline
   * @returns {Timeline} Timeline instance for chaining
   */
  function resume() {
    if (!isPaused) return api;
    
    isPaused = false;
    animationControllers.forEach(controller => {
      try {
        controller.resume();
      } catch (e) {
        // Ignore errors during resume
      }
    });
    
    return api;
  }
  
  /**
   * Cancel all animations and reset
   * @returns {Timeline} Timeline instance for chaining
   */
  function cancel() {
    animationControllers.forEach(controller => {
      try {
        controller.cancel();
      } catch (e) {
        // Ignore errors during cancel
      }
    });
    
    isPlaying = false;
    isPaused = false;
    currentTime = 0;
    
    return api;
  }
  
  /**
   * Finish all animations immediately
   * @returns {Timeline} Timeline instance for chaining
   */
  function finish() {
    animationControllers.forEach(controller => {
      try {
        controller.finish();
      } catch (e) {
        // Ignore errors during finish
      }
    });
    
    isPlaying = false;
    isPaused = false;
    
    return api;
  }
  
  /**
   * Destroy all animations and cleanup resources
   * @returns {Timeline} Timeline instance for chaining
   */
  function destroy() {
    animationControllers.forEach(controller => {
      try {
        controller.destroy();
      } catch (e) {
        // Ignore errors during destroy
      }
    });
    
    animationControllers = [];
    isPlaying = false;
    isPaused = false;
    currentTime = 0;
    
    return api;
  }
  
  /**
   * Get total timeline duration
   * @returns {number} Total duration in ms
   */
  function getTotalDuration() {
    if (steps.length === 0) return 0;
    
    const lastStep = steps[steps.length - 1];
    return lastStep.startTime + (lastStep.duration || 0);
  }
  
  /**
   * Seek to a specific time in the timeline
   * @param {number} time - Time in ms to seek to
   * @returns {Timeline} Timeline instance for chaining
   */
  function seek(time) {
    currentTime = Math.max(0, Math.min(time, getTotalDuration()));
    
    // Update each controller based on seek position
    animationControllers.forEach((controller, index) => {
      const step = steps.find(s => s.controller === controller);
      if (!step) return;
      
      const stepStart = step.startTime;
      const stepEnd = stepStart + (step.duration || defaultDuration);
      
      try {
        if (currentTime < stepStart) {
          // Before this animation starts
          controller.cancel();
        } else if (currentTime >= stepEnd) {
          // After this animation ends
          controller.finish();
        } else {
          // During this animation
          const progress = (currentTime - stepStart) / (step.duration || defaultDuration);
          // Note: WAAPI doesn't have direct currentTime setter in all browsers
          // This is a best-effort implementation
          controller.play();
        }
      } catch (e) {
        // Ignore seek errors
      }
    });
    
    return api;
  }
  
  /**
   * Fluent API object
   */
  const api = {
    /**
     * Animate an element TO its final state
     * @param {Element|string|Array} target - Target element(s)
     * @param {Object} config - Animation configuration
     * @param {Object} [config.effect] - Effect to apply
     * @param {Object} [config.timing] - Timing options
     * @param {number} [config.duration] - Duration override
     * @param {string} [config.easing] - Easing override
     * @returns {Timeline} Timeline instance for chaining
     */
    to(target, config = {}) {
      const startTime = getStartTime();
      const duration = config.duration || config.timing?.duration || defaultDuration;
      const easing = config.easing || config.timing?.easing || defaultEasing;
      const fill = config.fill || config.timing?.fill || 'both';
      
      addStep({
        type: StepType.TO,
        target: resolveTarget(target),
        effect: config.effect,
        startTime,
        duration,
        easing,
        fill,
        timing: config.timing || {}
      });
      
      return api;
    },
    
    /**
     * Animate an element FROM its initial state (reverse animation)
     * @param {Element|string|Array} target - Target element(s)
     * @param {Object} config - Animation configuration
     * @returns {Timeline} Timeline instance for chaining
     */
    from(target, config = {}) {
      const startTime = getStartTime();
      const duration = config.duration || config.timing?.duration || defaultDuration;
      const easing = config.easing || config.timing?.easing || defaultEasing;
      const fill = config.fill || config.timing?.fill || 'both';
      
      addStep({
        type: StepType.FROM,
        target: resolveTarget(target),
        effect: config.effect,
        startTime,
        duration,
        easing,
        fill,
        timing: config.timing || {},
        reverse: true
      });
      
      return api;
    },
    
    /**
     * Add a wait/delay in the timeline
     * @param {number} duration - Duration to wait in ms
     * @returns {Timeline} Timeline instance for chaining
     */
    wait(duration) {
      const startTime = getStartTime();
      
      addStep({
        type: StepType.WAIT,
        startTime,
        duration: duration || 0
      });
      
      return api;
    },
    
    /**
     * Add a label marker for seeking
     * @param {string} name - Label name
     * @returns {Timeline} Timeline instance for chaining
     */
    label(name) {
      const currentTime = getStartTime();
      labels[name] = currentTime;
      
      addStep({
        type: StepType.LABEL,
        name,
        startTime: currentTime,
        duration: 0
      });
      
      return api;
    },
    
    /**
     * Set the current label context (subsequent animations align to this label)
     * @param {string} name - Label name
     * @returns {Timeline} Timeline instance for chaining
     */
    at(name) {
      if (labels[name] !== undefined) {
        currentLabel = name;
      } else {
        // Create the label if it doesn't exist
        currentLabel = name;
        labels[name] = getStartTime();
      }
      
      return api;
    },
    
    /**
     * Add parallel animations within the timeline
     * @param {Function} callback - Function to define parallel steps
     * @returns {Timeline} Timeline instance for chaining
     */
    parallel(callback) {
      if (typeof callback !== 'function') {
        throw new Error('Timeline.parallel() requires a callback function');
      }
      
      const startTime = getStartTime();
      const subTimeline = timeline({ defaultDuration, defaultEasing });
      
      // Execute callback with sub-timeline
      callback(subTimeline);
      
      // Add all sub-steps starting at the same time
      subTimeline.getSteps().forEach(step => {
        if (step.type !== StepType.LABEL) {
          addStep({
            ...step,
            startTime: startTime + step.startTime
          });
        }
      });
      
      return api;
    },
    
    // Playback controls
    play,
    pause,
    resume,
    cancel,
    finish,
    destroy,
    seek,
    
    // Inspection
    getTotalDuration,
    
    /**
     * Get all steps (for internal use)
     * @returns {Array} Array of steps
     */
    getSteps() {
      return [...steps];
    },
    
    /**
     * Check if timeline is currently playing
     * @returns {boolean}
     */
    get isPlaying() {
      return isPlaying && !isPaused;
    },
    
    /**
     * Check if timeline is paused
     * @returns {boolean}
     */
    get isPaused() {
      return isPaused;
    },
    
    /**
     * Get current playback position
     * @returns {number} Current time in ms
     */
    getCurrentTime() {
      return currentTime;
    }
  };
  
  return api;
}

export default timeline;
