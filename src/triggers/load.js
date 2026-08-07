/**
 * Load Trigger
 * Triggers animation when page/DOM is loaded
 */

export const load = {
  name: 'load',
  
  /**
   * Setup function for load trigger
   * @param {Element[]} targets - Target elements
   * @param {Function} playAnimation - Function to play the animation
   * @param {Object} options - Trigger options
   * @returns {Function} Cleanup function
   */
  setup(targets, playAnimation, options = {}) {
    const { delay = 0 } = options;
    
    const handleLoad = () => {
      setTimeout(() => {
        playAnimation();
      }, delay);
    };

    // Check if already loaded
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad, { once: true });
    }

    // Cleanup function
    return () => {
      window.removeEventListener('load', handleLoad);
    };
  }
};

/**
 * DOM Ready trigger (fires when DOM is ready, not waiting for images)
 */
export const domReady = {
  name: 'domReady',
  
  setup(targets, playAnimation, options = {}) {
    const { delay = 0 } = options;
    
    const handleReady = () => {
      setTimeout(() => {
        playAnimation();
      }, delay);
    };

    if (document.readyState !== 'loading') {
      handleReady();
    } else {
      document.addEventListener('DOMContentLoaded', handleReady, { once: true });
    }

    return () => {
      document.removeEventListener('DOMContentLoaded', handleReady);
    };
  }
};
