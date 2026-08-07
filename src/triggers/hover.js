/**
 * Hover Trigger
 * Triggers animation on mouse enter/leave
 */

export const hover = {
  name: 'hover',
  
  /**
   * Setup function for hover trigger
   * @param {Element[]} targets - Target elements
   * @param {Function} playAnimation - Function to play the animation
   * @param {Object} options - Trigger options
   * @returns {Function} Cleanup function
   */
  setup(targets, playAnimation, options = {}) {
    const { 
      once = false,      // Only trigger once per element
      reverse = true,    // Reverse animation on leave
      delay = 0          // Delay before playing
    } = options;

    const playedElements = new WeakSet();
    const timers = new Map();

    const handleEnter = (element) => {
      // Clear any pending leave timer
      if (timers.has(element)) {
        clearTimeout(timers.get(element));
        timers.delete(element);
      }

      // Handle once option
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

    const handleLeave = (element) => {
      // Clear any pending enter timer
      if (timers.has(element)) {
        clearTimeout(timers.get(element));
        timers.delete(element);
      }

      if (reverse && (!once || !playedElements.has(element))) {
        // Could implement reverse logic here if needed
      }
    };

    // Attach listeners to each target
    targets.forEach(element => {
      element.addEventListener('mouseenter', () => handleEnter(element));
      element.addEventListener('mouseleave', () => handleLeave(element));
    });

    // Cleanup function
    return () => {
      targets.forEach(element => {
        element.removeEventListener('mouseenter', () => handleEnter(element));
        element.removeEventListener('mouseleave', () => handleLeave(element));
      });
      
      timers.forEach(timer => clearTimeout(timer));
      timers.clear();
    };
  }
};

/**
 * Pointer Enter/Leave Trigger (works with touch and pen)
 */
export const pointerHover = {
  name: 'pointerHover',
  
  setup(targets, playAnimation, options = {}) {
    const { once = false, delay = 0 } = options;
    const playedElements = new WeakSet();
    const timers = new Map();

    const handlePointerEnter = (element) => {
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

    targets.forEach(element => {
      element.addEventListener('pointerenter', () => handlePointerEnter(element));
    });

    return () => {
      targets.forEach(element => {
        element.removeEventListener('pointerenter', () => handlePointerEnter(element));
      });
      
      timers.forEach(timer => clearTimeout(timer));
      timers.clear();
    };
  }
};
