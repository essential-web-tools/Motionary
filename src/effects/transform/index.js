/**
 * Transform Effects
 * Slide, scale, rotate, flip animations
 */

/**
 * Slide effect
 * @param {Object} options
 * @param {number} options.x - X axis translation in pixels
 * @param {number} options.y - Y axis translation in pixels
 * @param {number} options.z - Z axis translation in pixels
 * @param {boolean} options.invert - If true, animate from position to origin
 */
export function slide(options = {}) {
  const { x = 0, y = 0, z = 0, invert = false } = options;
  
  const translate = `translate3d(${x}px, ${y}px, ${z}px)`;
  
  if (invert) {
    return {
      name: 'slide',
      keyframes: [
        { transform: translate, opacity: 0 },
        { transform: 'translate3d(0, 0, 0)', opacity: 1 }
      ]
    };
  }
  
  return {
    name: 'slide',
    keyframes: [
      { transform: 'translate3d(0, 0, 0)', opacity: 1 },
      { transform: translate, opacity: 1 }
    ]
  };
}

/**
 * Slide in from position
 * @param {Object} options
 * @param {number} options.x - X offset (default: 0)
 * @param {number} options.y - Y offset (default: 40 for slideUp feel)
 */
export function slideIn(options = {}) {
  const { x = 0, y = 40 } = options;
  
  return {
    name: 'slideIn',
    keyframes: [
      { transform: `translate3d(${x}px, ${y}px, 0)`, opacity: 0 },
      { transform: 'translate3d(0, 0, 0)', opacity: 1 }
    ]
  };
}

/**
 * Slide out to position
 * @param {Object} options
 * @param {number} options.x - X offset
 * @param {number} options.y - Y offset
 */
export function slideOut(options = {}) {
  const { x = 0, y = 40 } = options;
  
  return {
    name: 'slideOut',
    keyframes: [
      { transform: 'translate3d(0, 0, 0)', opacity: 1 },
      { transform: `translate3d(${x}px, ${y}px, 0)`, opacity: 0 }
    ]
  };
}

/**
 * Scale effect
 * @param {Object} options
 * @param {number} options.from - Starting scale
 * @param {number} options.to - Ending scale
 */
export function scale(options = {}) {
  const { from = 0.8, to = 1 } = options;
  
  return {
    name: 'scale',
    keyframes: [
      { transform: `scale(${from})` },
      { transform: `scale(${to})` }
    ]
  };
}

export const scaleIn = {
  name: 'scaleIn',
  keyframes: [
    { transform: 'scale(0.8)', opacity: 0 },
    { transform: 'scale(1)', opacity: 1 }
  ]
};

export const scaleOut = {
  name: 'scaleOut',
  keyframes: [
    { transform: 'scale(1)', opacity: 1 },
    { transform: 'scale(1.2)', opacity: 0 }
  ]
};

/**
 * Rotate effect
 * @param {Object} options
 * @param {number} options.degrees - Rotation degrees
 * @param {string} options.axis - Rotation axis ('x', 'y', 'z')
 */
export function rotate(options = {}) {
  const { degrees = 360, axis = 'z' } = options;
  
  return {
    name: 'rotate',
    keyframes: [
      { transform: `rotate${axis.toUpperCase()}(0deg)` },
      { transform: `rotate${axis.toUpperCase()}(${degrees}deg)` }
    ]
  };
}

export const rotateIn = {
  name: 'rotateIn',
  keyframes: [
    { transform: 'rotate(-180deg)', opacity: 0 },
    { transform: 'rotate(0deg)', opacity: 1 }
  ]
};

export const rotateOut = {
  name: 'rotateOut',
  keyframes: [
    { transform: 'rotate(0deg)', opacity: 1 },
    { transform: 'rotate(180deg)', opacity: 0 }
  ]
};

/**
 * Flip effect
 * @param {Object} options
 * @param {string} options.axis - 'x' or 'y'
 */
export function flip(options = {}) {
  const { axis = 'y' } = options;
  const axisUpper = axis.toUpperCase();
  
  return {
    name: 'flip',
    keyframes: [
      { transform: `rotate${axisUpper}(-90deg)`, opacity: 0 },
      { transform: `rotate${axisUpper}(0deg)`, opacity: 1 }
    ]
  };
}
