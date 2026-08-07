/**
 * Text Effects
 * textReveal, textFade, textSlide, textBlur, textScale, wordReveal, characterReveal, lineReveal
 */

export const textFade = {
  name: 'textFade',
  keyframes: [
    { opacity: 0 },
    { opacity: 1 }
  ]
};

export const textSlide = {
  name: 'textSlide',
  keyframes: [
    { transform: 'translateY(1em)', opacity: 0 },
    { transform: 'translateY(0)', opacity: 1 }
  ]
};

export const textBlur = {
  name: 'textBlur',
  keyframes: [
    { filter: 'blur(10px)', opacity: 0 },
    { filter: 'blur(0px)', opacity: 1 }
  ]
};

export const textScale = {
  name: 'textScale',
  keyframes: [
    { transform: 'scale(0.8)', opacity: 0 },
    { transform: 'scale(1)', opacity: 1 }
  ]
};

/**
 * Text reveal effect with clip-path
 */
export const textReveal = {
  name: 'textReveal',
  keyframes: [
    { clipPath: 'inset(0 100% 0 0)' },
    { clipPath: 'inset(0 0 0 0)' }
  ]
};

/**
 * Create word-by-word reveal animation
 * Requires target elements to have words wrapped in spans
 * @param {Object} options
 * @param {number} options.delay - Delay between words in ms
 */
export function wordReveal(options = {}) {
  const { delay = 50 } = options;
  
  return {
    name: 'wordReveal',
    keyframes: [
      { opacity: 0, transform: 'translateY(100%)' },
      { opacity: 1, transform: 'translateY(0)' }
    ],
    staggerDelay: delay
  };
}

/**
 * Create character-by-character reveal animation
 * Requires target elements to have characters wrapped in spans
 * @param {Object} options
 * @param {number} options.delay - Delay between characters in ms
 */
export function characterReveal(options = {}) {
  const { delay = 30 } = options;
  
  return {
    name: 'characterReveal',
    keyframes: [
      { opacity: 0, transform: 'translateY(50%)' },
      { opacity: 1, transform: 'translateY(0)' }
    ],
    staggerDelay: delay
  };
}

/**
 * Line-by-line reveal effect
 * @param {Object} options
 * @param {number} options.delay - Delay between lines in ms
 */
export function lineReveal(options = {}) {
  const { delay = 100 } = options;
  
  return {
    name: 'lineReveal',
    keyframes: [
      { opacity: 0, transform: 'translateX(-20px)' },
      { opacity: 1, transform: 'translateX(0)' }
    ],
    staggerDelay: delay
  };
}
