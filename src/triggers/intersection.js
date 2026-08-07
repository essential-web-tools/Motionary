/**
 * Intersection Trigger
 * Triggers animation when element enters/leaves viewport using IntersectionObserver
 */

export const intersection = {
  name: 'intersection',
  
  /**
   * Setup function for intersection trigger
   * @param {Element[]} targets - Target elements
   * @param {Function} playAnimation - Function to play the animation
   * @param {Object} options - Trigger options
   * @returns {Function} Cleanup function
   */
  setup(targets, playAnimation, options = {}) {
    const {
      threshold = 0.1,    // Percentage of element visible to trigger
      root = null,        // Root element for intersection (null = viewport)
      rootMargin = '0px', // Margin around root
      once = true,        // Only trigger once per element
      replay = false,     // Replay on re-entry (opposite of once)
      enter = true,       // Trigger on enter
      leave = false       // Trigger on leave
    } = options;

    const playedElements = new WeakSet();
    const observerOptions = {
      threshold: Array.isArray(threshold) ? threshold : [threshold],
      root,
      rootMargin
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const element = entry.target;

        if (enter && entry.isIntersecting) {
          if (once && playedElements.has(element)) {
            return;
          }

          playAnimation(element);

          if (once) {
            playedElements.add(element);
            observer.unobserve(element);
          }
        }

        if (leave && !entry.isIntersecting) {
          if (!once || playedElements.has(element)) {
            playAnimation(element);
          }
        }
      });
    }, observerOptions);

    // Observe all targets
    targets.forEach(element => {
      observer.observe(element);
    });

    // Cleanup function
    return () => {
      targets.forEach(element => {
        observer.unobserve(element);
      });
      observer.disconnect();
    };
  }
};

/**
 * Scroll Trigger (alias for intersection with specific options)
 * Deprecated: Use intersection directly instead
 */
export const scroll = {
  name: 'scroll',
  
  setup(targets, playAnimation, options = {}) {
    const {
      threshold = 0.2,
      rootMargin = '-50px 0px',
      once = true
    } = options;

    // Delegate to intersection trigger
    return intersection.setup(targets, playAnimation, {
      threshold,
      rootMargin,
      once,
      enter: true,
      leave: false
    });
  }
};

/**
 * In View Trigger (triggers when fully visible)
 */
export const inView = {
  name: 'inView',
  
  setup(targets, playAnimation, options = {}) {
    const { once = true } = options;

    return intersection.setup(targets, playAnimation, {
      threshold: 1.0,  // Fully visible
      once,
      enter: true,
      leave: false
    });
  }
};
