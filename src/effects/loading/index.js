/**
 * Loading Effects
 * spinner, dots, pulse, skeleton, shimmer, progress
 */

export const spinner = {
  name: 'spinner',
  keyframes: [
    { transform: 'rotate(0deg)' },
    { transform: 'rotate(360deg)' }
  ]
};

export const dots = {
  name: 'dots',
  keyframes: [
    { opacity: 0.3, transform: 'scale(0.8)' },
    { opacity: 1, transform: 'scale(1)' },
    { opacity: 0.3, transform: 'scale(0.8)' }
  ]
};

export const loadingPulse = {
  name: 'loadingPulse',
  keyframes: [
    { opacity: 0.6 },
    { opacity: 1 },
    { opacity: 0.6 }
  ]
};

/**
 * Skeleton loading effect
 * Creates a shimmer animation for placeholder content
 */
export const skeleton = {
  name: 'skeleton',
  keyframes: [
    { backgroundPosition: '-200% 0' },
    { backgroundPosition: '200% 0' }
  ],
  styles: {
    backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.05) 25%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.05) 75%)',
    backgroundSize: '200% 100%'
  }
};

/**
 * Shimmer effect (alias for skeleton)
 */
export const shimmer = skeleton;

/**
 * Progress bar fill effect
 * @param {Object} options
 * @param {number} options.from - Starting percentage (0-100)
 * @param {number} options.to - Ending percentage (0-100)
 */
export function progress(options = {}) {
  const { from = 0, to = 100 } = options;
  
  return {
    name: 'progress',
    keyframes: [
      { width: `${from}%` },
      { width: `${to}%` }
    ]
  };
}
