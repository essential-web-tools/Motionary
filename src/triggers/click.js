/**
 * Click Trigger
 * Triggers animation on click/tap
 */

export const click = {
  name: 'click',
  
  /**
   * Setup function for click trigger
   * @param {Element[]} targets - Target elements
   * @param {Function} playAnimation - Function to play the animation
   * @param {Object} options - Trigger options
   * @returns {Function} Cleanup function
   */
  setup(targets, playAnimation, options = {}) {
    const { 
      once = false,      // Only trigger once per element
      toggle = false,    // Toggle between play and cancel
      delay = 0          // Delay before playing
    } = options;

    const playedElements = new WeakSet();
    const toggledState = new WeakMap();
    const timers = new Map();

    const handleClick = (element) => {
      if (timers.has(element)) {
        clearTimeout(timers.get(element));
        timers.delete(element);
      }

      const timer = setTimeout(() => {
        if (once && playedElements.has(element)) {
          return;
        }

        if (toggle) {
          // Toggle between play and cancel
          const isPlaying = toggledState.get(element) || false;
          if (isPlaying) {
            // Would need access to animation instance to cancel
            toggledState.set(element, false);
          } else {
            playAnimation(element);
            toggledState.set(element, true);
          }
        } else {
          playAnimation(element);
          if (once) {
            playedElements.add(element);
          }
        }
      }, delay);

      timers.set(element, timer);
    };

    // Attach listeners to each target
    targets.forEach(element => {
      element.addEventListener('click', () => handleClick(element));
    });

    // Cleanup function
    return () => {
      targets.forEach(element => {
        element.removeEventListener('click', () => handleClick(element));
      });
      
      timers.forEach(timer => clearTimeout(timer));
      timers.clear();
    };
  }
};

/**
 * Tap Trigger (alias for click, optimized for touch)
 */
export const tap = click;
