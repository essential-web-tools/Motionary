/**
 * Resize Trigger
 * Triggers animation on window/element resize
 */

export const resize = {
  name: 'resize',
  
  /**
   * Setup function for resize trigger
   * @param {Element[]} targets - Target elements
   * @param {Function} playAnimation - Function to play the animation
   * @param {Object} options - Trigger options
   * @returns {Function} Cleanup function
   */
  setup(targets, playAnimation, options = {}) {
    const {
      once = false,       // Only trigger once
      delay = 100,        // Debounce delay
      target = 'window'   // 'window' or element index
    } = options;

    const playedElements = new WeakSet();
    let timer = null;

    const handleResize = () => {
      if (timer) {
        clearTimeout(timer);
      }

      timer = setTimeout(() => {
        targets.forEach((element, index) => {
          if (once && playedElements.has(element)) {
            return;
          }

          playAnimation(element);

          if (once) {
            playedElements.add(element);
          }
        });
      }, delay);
    };

    // Determine resize target
    if (target === 'window') {
      window.addEventListener('resize', handleResize);
    } else if (typeof target === 'number' && targets[target]) {
      targets[target].addEventListener('resize', handleResize);
    }

    // Cleanup function
    return () => {
      if (target === 'window') {
        window.removeEventListener('resize', handleResize);
      } else if (typeof target === 'number' && targets[target]) {
        targets[target].removeEventListener('resize', handleResize);
      }
      
      if (timer) {
        clearTimeout(timer);
      }
    };
  }
};
