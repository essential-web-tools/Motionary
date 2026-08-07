/**
 * Background Effects
 * backgroundFade, backgroundShift, gradientShift, gradientFlow, backgroundZoom
 */

/**
 * Background color fade effect
 * @param {Object} options
 * @param {string} options.from - Starting color
 * @param {string} options.to - Ending color
 */
export function backgroundFade(options = {}) {
  const { from = 'transparent', to = 'rgba(0,0,0,0.5)' } = options;
  
  return {
    name: 'backgroundFade',
    keyframes: [
      { backgroundColor: from },
      { backgroundColor: to }
    ]
  };
}

/**
 * Background position shift effect
 * @param {Object} options
 * @param {string} options.fromX - Starting X position
 * @param {string} options.fromY - Starting Y position
 * @param {string} options.toX - Ending X position
 * @param {string} options.toY - Ending Y position
 */
export function backgroundShift(options = {}) {
  const { fromX = '0%', fromY = '0%', toX = '100%', toY = '100%' } = options;
  
  return {
    name: 'backgroundShift',
    keyframes: [
      { backgroundPosition: `${fromX} ${fromY}` },
      { backgroundPosition: `${toX} ${toY}` }
    ]
  };
}

/**
 * Gradient shift effect
 * @param {Object} options
 * @param {string} options.from - Starting gradient
 * @param {string} options.to - Ending gradient
 */
export function gradientShift(options = {}) {
  const { 
    from = 'linear-gradient(45deg, #ff6b6b, #4ecdc4)', 
    to = 'linear-gradient(135deg, #667eea, #764ba2)' 
  } = options;
  
  return {
    name: 'gradientShift',
    keyframes: [
      { backgroundImage: from },
      { backgroundImage: to }
    ]
  };
}

/**
 * Gradient flow animation (continuous)
 * @param {Object} options
 * @param {number} options.angle - Animation angle in degrees
 */
export function gradientFlow(options = {}) {
  const { angle = 360 } = options;
  
  return {
    name: 'gradientFlow',
    keyframes: [
      { backgroundPosition: '0% 50%' },
      { backgroundPosition: '100% 50%' }
    ]
  };
}

/**
 * Background zoom effect using transform
 */
export const backgroundZoom = {
  name: 'backgroundZoom',
  keyframes: [
    { transform: 'scale(1)' },
    { transform: 'scale(1.1)' }
  ]
};
