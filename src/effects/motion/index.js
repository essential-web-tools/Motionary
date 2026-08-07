/**
 * Motion Effects
 * Bounce, elastic, pulse, shake, wiggle, swing, float
 */

export const bounce = {
  name: 'bounce',
  keyframes: [
    { transform: 'translateY(0)' },
    { transform: 'translateY(-30px)' },
    { transform: 'translateY(0)' },
    { transform: 'translateY(-15px)' },
    { transform: 'translateY(0)' }
  ]
};

export const elastic = {
  name: 'elastic',
  keyframes: [
    { transform: 'scale(0.3)', easing: 'ease-in' },
    { transform: 'scale(1.1)', easing: 'ease-out' },
    { transform: 'scale(0.9)' },
    { transform: 'scale(1)' }
  ]
};

export const pulse = {
  name: 'pulse',
  keyframes: [
    { transform: 'scale(1)' },
    { transform: 'scale(1.05)' },
    { transform: 'scale(1)' }
  ]
};

export const shake = {
  name: 'shake',
  keyframes: [
    { transform: 'translateX(0)' },
    { transform: 'translateX(-10px)' },
    { transform: 'translateX(10px)' },
    { transform: 'translateX(-10px)' },
    { transform: 'translateX(10px)' },
    { transform: 'translateX(0)' }
  ]
};

export const wiggle = {
  name: 'wiggle',
  keyframes: [
    { transform: 'rotate(0deg)' },
    { transform: 'rotate(-5deg)' },
    { transform: 'rotate(5deg)' },
    { transform: 'rotate(-5deg)' },
    { transform: 'rotate(5deg)' },
    { transform: 'rotate(0deg)' }
  ]
};

export const swing = {
  name: 'swing',
  keyframes: [
    { transform: 'rotate(0deg)', transformOrigin: 'top center' },
    { transform: 'rotate(15deg)', transformOrigin: 'top center' },
    { transform: 'rotate(-10deg)', transformOrigin: 'top center' },
    { transform: 'rotate(5deg)', transformOrigin: 'top center' },
    { transform: 'rotate(0deg)', transformOrigin: 'top center' }
  ]
};

export const float = {
  name: 'float',
  keyframes: [
    { transform: 'translateY(0)' },
    { transform: 'translateY(-20px)' },
    { transform: 'translateY(0)' }
  ]
};
