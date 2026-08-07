/**
 * Fade Effect
 * Opacity-based fade animation
 */

export const fadeIn = {
  name: 'fadeIn',
  keyframes: [
    { opacity: 0 },
    { opacity: 1 }
  ]
};

export const fadeOut = {
  name: 'fadeOut',
  keyframes: [
    { opacity: 1 },
    { opacity: 0 }
  ]
};

/**
 * Parameterized fade effect
 * @param {Object} options
 * @param {number} options.from - Starting opacity (0-1)
 * @param {number} options.to - Ending opacity (0-1)
 */
export function fade(options = {}) {
  const { from = 0, to = 1 } = options;
  
  return {
    name: 'fade',
    keyframes: [
      { opacity: from },
      { opacity: to }
    ]
  };
}
