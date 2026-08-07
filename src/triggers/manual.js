/**
 * Manual Trigger
 * Allows manual control of animation playback
 */

export const manual = {
  name: 'manual',
  
  /**
   * Setup function for manual trigger
   * Animation is created but not automatically played
   * @param {Element[]} targets - Target elements
   * @param {Function} playAnimation - Function to play the animation
   * @param {Object} options - Trigger options
   * @returns {Function} Cleanup function
   */
  setup(targets, playAnimation, options = {}) {
    // Manual trigger doesn't auto-play
    // Returns the animation controller for manual manipulation
    
    return () => {
      // No cleanup needed for manual trigger
    };
  }
};

/**
 * Expose function for programmatic control
 */
export function expose(animations) {
  return {
    playAll: () => animations.forEach(a => a.play()),
    pauseAll: () => animations.forEach(a => a.pause()),
    cancelAll: () => animations.forEach(a => a.cancel()),
    finishAll: () => animations.forEach(a => a.finish()),
    destroyAll: () => animations.forEach(a => a.destroy())
  };
}
