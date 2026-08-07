/**
 * Motion Path Animation
 * Animates elements along SVG paths or custom path definitions
 */

import { AnimationController } from '../core/AnimationController.js';
import { resolveTarget } from '../core/TargetResolver.js';

/**
 * Parse SVG path data into points
 * @param {string} pathData - SVG path d attribute
 * @param {number} sampleRate - Number of samples per unit length
 * @returns {Array<{x: number, y: number}>} Array of points along the path
 */
function parsePathToPoints(pathData, sampleRate = 1) {
  // Create a temporary path element to use browser's path API
  const ns = 'http://www.w3.org/2000/svg';
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', pathData);
  document.body.appendChild(path);
  
  const length = path.getTotalLength();
  const points = [];
  const samples = Math.ceil(length * sampleRate);
  
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const point = path.getPointAtLength(t * length);
    points.push({ x: point.x, y: point.y });
  }
  
  document.body.removeChild(path);
  return points;
}

/**
 * Generate keyframes from path points
 * @param {Array<{x: number, y: number}>} points - Path points
 * @param {Object} options - Options
 * @returns {Array} WAAPI keyframes
 */
function generatePathKeyframes(points, options = {}) {
  const {
    rotate = false,
    offset = { x: 0, y: 0 },
    scale = 1
  } = options;
  
  if (points.length === 0) return [];
  
  const keyframes = points.map((point, index) => {
    const offset_ratio = index / (points.length - 1);
    const transform = `translate(${point.x * scale + offset.x}px, ${point.y * scale + offset.y}px)`;
    
    if (rotate && index < points.length - 1) {
      const next = points[index + 1];
      const angle = Math.atan2(next.y - point.y, next.x - point.x) * (180 / Math.PI);
      return {
        offset: offset_ratio,
        transform: `${transform} rotate(${angle}deg)`
      };
    }
    
    return {
      offset: offset_ratio,
      transform: transform
    };
  });
  
  return keyframes;
}

/**
 * Create a motion path animation effect
 * @param {Object} config - Motion path configuration
 * @param {string} [config.path] - SVG path data (d attribute)
 * @param {SVGPathElement} [config.pathElement] - Reference to SVG path element
 * @param {boolean} [config.rotate=false] - Rotate element to follow path direction
 * @param {Object} [config.offset] - Offset from path {x, y}
 * @param {number} [config.scale=1] - Scale factor for path
 * @param {number} [config.duration=1000] - Animation duration in ms
 * @returns {Object} Effect definition
 */
export function motionPath(config = {}) {
  const {
    path,
    pathElement,
    rotate = false,
    offset = { x: 0, y: 0 },
    scale = 1,
    duration = 1000
  } = config;
  
  return {
    name: 'motionPath',
    generator: () => {
      let points;
      
      if (pathElement) {
        // Use existing SVG path element
        const length = pathElement.getTotalLength();
        const samples = Math.max(50, Math.ceil(length / 2));
        points = [];
        
        for (let i = 0; i <= samples; i++) {
          const t = i / samples;
          const point = pathElement.getPointAtLength(t * length);
          points.push({ x: point.x, y: point.y });
        }
      } else if (path) {
        // Parse path data string
        points = parsePathToPoints(path, 0.5);
      } else {
        throw new Error('motionPath requires either "path" or "pathElement"');
      }
      
      return generatePathKeyframes(points, { rotate, offset, scale });
    },
    timing: {
      duration,
      easing: 'linear'
    }
  };
}

/**
 * Create a circular motion path
 * @param {Object} config - Circle configuration
 * @param {number} [config.radius=50] - Circle radius
 * @param {number} [config.cx=0] - Center X
 * @param {number} [config.cy=0] - Center Y
 * @param {boolean} [config.rotate=false] - Rotate to follow path
 * @param {number} [config.duration=2000] - Duration
 */
export function circularPath(config = {}) {
  const {
    radius = 50,
    cx = 0,
    cy = 0,
    rotate = false,
    duration = 2000
  } = config;
  
  return {
    name: 'circularPath',
    generator: () => {
      const points = [];
      const samples = 60;
      
      for (let i = 0; i <= samples; i++) {
        const angle = (i / samples) * Math.PI * 2;
        points.push({
          x: cx + Math.cos(angle) * radius,
          y: cy + Math.sin(angle) * radius
        });
      }
      
      return generatePathKeyframes(points, { rotate });
    },
    timing: {
      duration,
      easing: 'linear'
    }
  };
}

/**
 * Create a figure-eight motion path
 * @param {Object} config - Figure-eight configuration
 */
export function figureEightPath(config = {}) {
  const {
    width = 100,
    height = 50,
    rotate = false,
    duration = 2000
  } = config;
  
  return {
    name: 'figureEightPath',
    generator: () => {
      const points = [];
      const samples = 80;
      
      for (let i = 0; i <= samples; i++) {
        const t = (i / samples) * Math.PI * 2;
        // Lemniscate of Bernoulli parametric equations
        const x = width * Math.sin(t);
        const y = height * Math.sin(2 * t) / 2;
        points.push({ x, y });
      }
      
      return generatePathKeyframes(points, { rotate });
    },
    timing: {
      duration,
      easing: 'linear'
    }
  };
}

/**
 * Create a wave motion path
 * @param {Object} config - Wave configuration
 */
export function wavePath(config = {}) {
  const {
    amplitude = 30,
    wavelength = 100,
    cycles = 2,
    rotate = false,
    duration = 1500
  } = config;
  
  return {
    name: 'wavePath',
    generator: () => {
      const points = [];
      const samples = 60 * cycles;
      
      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const x = t * cycles * wavelength;
        const y = amplitude * Math.sin(t * Math.PI * 2 * cycles);
        points.push({ x, y });
      }
      
      return generatePathKeyframes(points, { rotate });
    },
    timing: {
      duration,
      easing: 'linear'
    }
  };
}

/**
 * Create a motion path animation controller directly
 * @param {Element|string|Array} target - Target element(s)
 * @param {Object} config - Motion path configuration
 * @returns {AnimationController} Animation controller
 */
export function animateMotionPath(target, config = {}) {
  const effect = motionPath(config);
  const resolvedTargets = resolveTarget(target);
  
  const controllers = resolvedTargets.map(el => {
    const keyframes = effect.generator ? effect.generator(el) : effect.keyframes;
    
    return new AnimationController(el, { keyframes }, {
      timing: effect.timing,
      autoStart: config.autoStart !== false
    });
  });
  
  return controllers.length === 1 ? controllers[0] : controllers;
}

export default motionPath;
