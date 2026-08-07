/**
 * Focus Trigger
 * Triggers animation on focus/blur events
 */

export const focus = {
  name: 'focus',
  
  /**
   * Setup function for focus trigger
   * @param {Element[]} targets - Target elements
   * @param {Function} playAnimation - Function to play the animation
   * @param {Object} options - Trigger options
   * @returns {Function} Cleanup function
   */
  setup(targets, playAnimation, options = {}) {
    const { 
      once = false,      // Only trigger once per element
      blur = false,      // Also animate on blur
      delay = 0          // Delay before playing
    } = options;

    const playedElements = new WeakSet();
    const timers = new Map();

    const handleFocus = (element) => {
      if (timers.has(element)) {
        clearTimeout(timers.get(element));
        timers.delete(element);
      }

      if (once && playedElements.has(element)) {
        return;
      }

      const timer = setTimeout(() => {
        playAnimation(element);
        if (once) {
          playedElements.add(element);
        }
      }, delay);

      timers.set(element, timer);
    };

    const handleBlur = (element) => {
      if (blur) {
        // Could implement blur-specific animation
        playAnimation(element);
      }
    };

    // Attach listeners to each target
    targets.forEach(element => {
      element.addEventListener('focus', () => handleFocus(element));
      if (blur) {
        element.addEventListener('blur', () => handleBlur(element));
      }
    });

    // Cleanup function
    return () => {
      targets.forEach(element => {
        element.removeEventListener('focus', () => handleFocus(element));
        if (blur) {
          element.removeEventListener('blur', () => handleBlur(element));
        }
      });
      
      timers.forEach(timer => clearTimeout(timer));
      timers.clear();
    };
  }
};

/**
 * Blur Trigger (fires when element loses focus)
 */
export const blur = {
  name: 'blur',
  
  setup(targets, playAnimation, options = {}) {
    const { delay = 0 } = options;
    const timers = new Map();

    const handleBlur = (element) => {
      if (timers.has(element)) {
        clearTimeout(timers.get(element));
        timers.delete(element);
      }

      const timer = setTimeout(() => {
        playAnimation(element);
      }, delay);

      timers.set(element, timer);
    };

    targets.forEach(element => {
      element.addEventListener('blur', () => handleBlur(element));
    });

    return () => {
      targets.forEach(element => {
        element.removeEventListener('blur', () => handleBlur(element));
      });
      
      timers.forEach(timer => clearTimeout(timer));
      timers.clear();
    };
  }
};
