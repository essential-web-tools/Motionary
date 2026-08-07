/**
 * Filter Effects
 * Blur, brightness, contrast, grayscale, saturate
 */

/**
 * Blur effect
 * @param {Object} options
 * @param {number} options.from - Starting blur in pixels
 * @param {number} options.to - Ending blur in pixels
 */
export function blur(options = {}) {
  const { from = 10, to = 0 } = options;
  
  return {
    name: 'blur',
    keyframes: [
      { filter: `blur(${from}px)` },
      { filter: `blur(${to}px)` }
    ]
  };
}

export const blurIn = {
  name: 'blurIn',
  keyframes: [
    { filter: 'blur(10px)', opacity: 0 },
    { filter: 'blur(0px)', opacity: 1 }
  ]
};

export const blurOut = {
  name: 'blurOut',
  keyframes: [
    { filter: 'blur(0px)', opacity: 1 },
    { filter: 'blur(10px)', opacity: 0 }
  ]
};

/**
 * Brightness effect
 * @param {Object} options
 * @param {number} options.from - Starting brightness (0-2)
 * @param {number} options.to - Ending brightness (0-2)
 */
export function brightness(options = {}) {
  const { from = 0.5, to = 1 } = options;
  
  return {
    name: 'brightness',
    keyframes: [
      { filter: `brightness(${from})` },
      { filter: `brightness(${to})` }
    ]
  };
}

/**
 * Contrast effect
 * @param {Object} options
 * @param {number} options.from - Starting contrast (0-2)
 * @param {number} options.to - Ending contrast (0-2)
 */
export function contrast(options = {}) {
  const { from = 0.5, to = 1 } = options;
  
  return {
    name: 'contrast',
    keyframes: [
      { filter: `contrast(${from})` },
      { filter: `contrast(${to})` }
    ]
  };
}

/**
 * Grayscale effect
 * @param {Object} options
 * @param {number} options.from - Starting grayscale (0-1)
 * @param {number} options.to - Ending grayscale (0-1)
 */
export function grayscale(options = {}) {
  const { from = 1, to = 0 } = options;
  
  return {
    name: 'grayscale',
    keyframes: [
      { filter: `grayscale(${from})` },
      { filter: `grayscale(${to})` }
    ]
  };
}

/**
 * Saturate effect
 * @param {Object} options
 * @param {number} options.from - Starting saturation (0-2)
 * @param {number} options.to - Ending saturation (0-2)
 */
export function saturate(options = {}) {
  const { from = 0, to = 1 } = options;
  
  return {
    name: 'saturate',
    keyframes: [
      { filter: `saturate(${from})` },
      { filter: `saturate(${to})` }
    ]
  };
}
