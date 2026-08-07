/**
 * Keyboard Trigger
 * Triggers animation on keyboard events
 */

export const keyboard = {
  name: 'keyboard',
  
  /**
   * Setup function for keyboard trigger
   * @param {Element[]} targets - Target elements
   * @param {Function} playAnimation - Function to play the animation
   * @param {Object} options - Trigger options
   * @returns {Function} Cleanup function
   */
  setup(targets, playAnimation, options = {}) {
    const {
      key = null,         // Specific key to listen for (null = any key)
      event = 'keydown',  // 'keydown', 'keyup', 'keypress'
      once = false,       // Only trigger once
      targetElement = null // Element to attach listener to (default: window)
    } = options;

    const playedElements = new WeakSet();

    const handleKey = (e) => {
      // Check if specific key is required
      if (key && e.key !== key) {
        return;
      }

      targets.forEach(element => {
        if (once && playedElements.has(element)) {
          return;
        }

        playAnimation(element);

        if (once) {
          playedElements.add(element);
        }
      });
    };

    const listenTarget = targetElement || window;
    listenTarget.addEventListener(event, handleKey);

    // Cleanup function
    return () => {
      listenTarget.removeEventListener(event, handleKey);
    };
  }
};

/**
 * Key Press Trigger (alias for keyboard with keydown)
 */
export const keyPress = {
  name: 'keyPress',
  
  setup(targets, playAnimation, options = {}) {
    return keyboard.setup(targets, playAnimation, {
      ...options,
      event: 'keydown'
    });
  }
};
