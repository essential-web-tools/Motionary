/**
 * SVG Effects
 * strokeReveal, draw, svgFade, svgScale, svgRotate
 */

/**
 * SVG stroke reveal effect
 * Uses stroke-dasharray and stroke-dashoffset for drawing animation
 * @param {Object} options
 * @param {number} options.duration - Animation duration hint
 */
export function strokeReveal(options = {}) {
  const { duration = 1000 } = options;
  
  return {
    name: 'strokeReveal',
    keyframes: [
      { strokeDashoffset: '100%' },
      { strokeDashoffset: '0%' }
    ],
    setup: (element) => {
      // Calculate path length for proper dash array
      if (element.getTotalLength) {
        const length = element.getTotalLength();
        element.style.strokeDasharray = length;
        element.style.strokeDashoffset = length;
      }
    }
  };
}

/**
 * Draw effect (alias for strokeReveal)
 */
export const draw = strokeReveal;

export const svgFade = {
  name: 'svgFade',
  keyframes: [
    { opacity: 0 },
    { opacity: 1 }
  ]
};

export const svgScale = {
  name: 'svgScale',
  keyframes: [
    { transform: 'scale(0.8)', opacity: 0 },
    { transform: 'scale(1)', opacity: 1 }
  ]
};

export const svgRotate = {
  name: 'svgRotate',
  keyframes: [
    { transform: 'rotate(-180deg)', opacity: 0 },
    { transform: 'rotate(0deg)', opacity: 1 }
  ]
};

/**
 * Morph effect for SVG paths
 * Note: Requires matching path point counts
 * @param {Object} options
 * @param {string} options.from - Starting path d attribute
 * @param {string} options.to - Ending path d attribute
 */
export function morph(options = {}) {
  const { from, to } = options;
  
  if (!from || !to) {
    throw new Error('morph effect requires from and to path values');
  }
  
  return {
    name: 'morph',
    keyframes: [
      { d: from },
      { d: to }
    ]
  };
}
