/**
 * Image Effects
 * imageReveal, imageZoom, imagePan, imageKenBurns, imageBlur, imageParallax
 */

export const imageReveal = {
  name: 'imageReveal',
  keyframes: [
    { clipPath: 'inset(0 100% 0 0)' },
    { clipPath: 'inset(0 0 0 0)' }
  ]
};

/**
 * Image zoom effect
 * @param {Object} options
 * @param {number} options.from - Starting scale
 * @param {number} options.to - Ending scale
 */
export function imageZoom(options = {}) {
  const { from = 1, to = 1.2 } = options;
  
  return {
    name: 'imageZoom',
    keyframes: [
      { transform: `scale(${from})` },
      { transform: `scale(${to})` }
    ]
  };
}

/**
 * Image pan effect
 * @param {Object} options
 * @param {string} options.direction - 'left', 'right', 'up', 'down'
 */
export function imagePan(options = {}) {
  const { direction = 'right' } = options;
  
  const positions = {
    left: ['translateX(-10%)', 'translateX(0)'],
    right: ['translateX(10%)', 'translateX(0)'],
    up: ['translateY(-10%)', 'translateY(0)'],
    down: ['translateY(10%)', 'translateY(0)']
  };
  
  const [from, to] = positions[direction] || positions.right;
  
  return {
    name: 'imagePan',
    keyframes: [
      { transform: from },
      { transform: to }
    ]
  };
}

/**
 * Ken Burns effect (combined zoom and pan)
 * @param {Object} options
 * @param {string} options.direction - Direction of pan
 */
export function imageKenBurns(options = {}) {
  const { direction = 'right' } = options;
  
  const transforms = {
    left: [{ transform: 'scale(1) translateX(-5%)' }, { transform: 'scale(1.1) translateX(5%)' }],
    right: [{ transform: 'scale(1) translateX(5%)' }, { transform: 'scale(1.1) translateX(-5%)' }],
    up: [{ transform: 'scale(1) translateY(-5%)' }, { transform: 'scale(1.1) translateY(5%)' }],
    down: [{ transform: 'scale(1) translateY(5%)' }, { transform: 'scale(1.1) translateY(-5%)' }]
  };
  
  return {
    name: 'imageKenBurns',
    keyframes: transforms[direction] || transforms.right
  };
}

export const imageBlur = {
  name: 'imageBlur',
  keyframes: [
    { filter: 'blur(10px)', transform: 'scale(1.1)' },
    { filter: 'blur(0px)', transform: 'scale(1)' }
  ]
};

/**
 * Parallax effect for images
 * @param {Object} options
 * @param {number} options.intensity - Parallax intensity
 */
export function imageParallax(options = {}) {
  const { intensity = 50 } = options;
  
  return {
    name: 'imageParallax',
    keyframes: [
      { transform: `translateY(-${intensity}px)` },
      { transform: `translateY(${intensity}px)` }
    ]
  };
}
