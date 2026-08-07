/**
 * Gestures Module
 * Touch and pointer gesture recognition for interactive animations
 */

import { AnimationController } from '../core/AnimationController.js';
import { resolveTarget } from '../core/TargetResolver.js';

/**
 * Gesture types
 */
const GestureType = {
  TAP: 'tap',
  DOUBLE_TAP: 'doubleTap',
  SWIPE: 'swipe',
  PAN: 'pan',
  PINCH: 'pinch',
  ROTATE: 'rotate',
  LONG_PRESS: 'longPress'
};

/**
 * Default gesture configuration
 */
const DEFAULT_CONFIG = {
  tapMaxTime: 250,
  doubleTapDelay: 300,
  swipeThreshold: 50,
  swipeMaxTime: 1000,
  longPressDelay: 500,
  pinchThreshold: 10,
  panThreshold: 5
};

/**
 * Gesture recognizer class
 */
class GestureRecognizer {
  constructor(element, options = {}) {
    this.element = element;
    this.options = { ...DEFAULT_CONFIG, ...options };
    this.handlers = {};
    this.state = {};
    this.touchStart = null;
    this.touchMove = null;
    this.lastTapTime = 0;
    this.longPressTimer = null;
    
    this.bindEvents();
  }

  bindEvents() {
    this.element.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: false });
    this.element.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
    this.element.addEventListener('touchend', this.handleTouchEnd.bind(this));
    this.element.addEventListener('touchcancel', this.handleTouchCancel.bind(this));
    
    // Pointer events for broader support
    this.element.addEventListener('pointerdown', this.handlePointerDown.bind(this));
    this.element.addEventListener('pointermove', this.handlePointerMove.bind(this));
    this.element.addEventListener('pointerup', this.handlePointerUp.bind(this));
    this.element.addEventListener('pointercancel', this.handlePointerCancel.bind(this));
    
    // Mouse fallback
    this.element.addEventListener('mousedown', this.handleMouseDown.bind(this));
    this.element.addEventListener('mousemove', this.handleMouseMove.bind(this));
    this.element.addEventListener('mouseup', this.handleMouseUp.bind(this));
  }

  handleTouchStart(e) {
    e.preventDefault();
    const touch = e.touches[0];
    this.touchStart = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now()
    };
    this.touchMove = null;
    
    // Start long press timer
    if (this.handlers[GestureType.LONG_PRESS]) {
      clearTimeout(this.longPressTimer);
      this.longPressTimer = setTimeout(() => {
        this.emit(GestureType.LONG_PRESS, { x: this.touchStart.x, y: this.touchStart.y });
        this.touchStart = null;
      }, this.options.longPressDelay);
    }
    
    this.emit('start', { x: this.touchStart.x, y: this.touchStart.y });
  }

  handleTouchMove(e) {
    if (!this.touchStart) return;
    e.preventDefault();
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - this.touchStart.x;
    const deltaY = touch.clientY - this.touchStart.y;
    
    this.touchMove = {
      x: touch.clientX,
      y: touch.clientY,
      deltaX,
      deltaY,
      distance: Math.sqrt(deltaX * deltaX + deltaY * deltaY),
      angle: Math.atan2(deltaY, deltaX) * (180 / Math.PI)
    };
    
    // Cancel long press on move
    clearTimeout(this.longPressTimer);
    
    // Emit pan event
    if (this.handlers[GestureType.PAN] && this.touchMove.distance > this.options.panThreshold) {
      this.emit(GestureType.PAN, this.touchMove);
    }
    
    this.emit('move', this.touchMove);
  }

  handleTouchEnd(e) {
    if (!this.touchStart) return;
    
    clearTimeout(this.longPressTimer);
    
    const endTime = Date.now();
    const deltaTime = endTime - this.touchStart.time;
    
    // Check for tap
    if (deltaTime < this.options.tapMaxTime && !this.touchMove) {
      // Check for double tap
      if (endTime - this.lastTapTime < this.options.doubleTapDelay) {
        this.emit(GestureType.DOUBLE_TAP, { x: this.touchStart.x, y: this.touchStart.y });
      } else {
        this.emit(GestureType.TAP, { x: this.touchStart.x, y: this.touchStart.y });
      }
      this.lastTapTime = endTime;
    }
    
    // Check for swipe
    if (this.touchMove && deltaTime < this.options.swipeMaxTime) {
      if (this.touchMove.distance > this.options.swipeThreshold) {
        const direction = this.getDirection(this.touchMove.angle);
        this.emit(GestureType.SWIPE, {
          ...this.touchMove,
          direction
        });
      }
    }
    
    this.emit('end', { ...this.touchMove, x: this.touchStart.x, y: this.touchStart.y });
    
    this.touchStart = null;
    this.touchMove = null;
  }

  handleTouchCancel() {
    clearTimeout(this.longPressTimer);
    this.touchStart = null;
    this.touchMove = null;
  }

  handlePointerDown(e) {
    if (e.pointerType === 'mouse') return;
    this.handleTouchStart(e);
  }

  handlePointerMove(e) {
    if (e.pointerType === 'mouse') return;
    this.handleTouchMove(e);
  }

  handlePointerUp(e) {
    if (e.pointerType === 'mouse') return;
    this.handleTouchEnd(e);
  }

  handlePointerCancel() {
    this.handleTouchCancel();
  }

  handleMouseDown(e) {
    this.touchStart = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now()
    };
    this.touchMove = null;
    this.emit('start', { x: this.touchStart.x, y: this.touchStart.y });
  }

  handleMouseMove(e) {
    if (!this.touchStart) return;
    
    const deltaX = e.clientX - this.touchStart.x;
    const deltaY = e.clientY - this.touchStart.y;
    
    this.touchMove = {
      x: e.clientX,
      y: e.clientY,
      deltaX,
      deltaY,
      distance: Math.sqrt(deltaX * deltaX + deltaY * deltaY),
      angle: Math.atan2(deltaY, deltaX) * (180 / Math.PI)
    };
    
    if (this.handlers[GestureType.PAN] && this.touchMove.distance > this.options.panThreshold) {
      this.emit(GestureType.PAN, this.touchMove);
    }
    
    this.emit('move', this.touchMove);
  }

  handleMouseUp(e) {
    if (!this.touchStart) return;
    
    const deltaTime = Date.now() - this.touchStart.time;
    
    if (deltaTime < this.options.tapMaxTime && !this.touchMove) {
      this.emit(GestureType.TAP, { x: this.touchStart.x, y: this.touchStart.y });
    }
    
    this.emit('end', { ...this.touchMove, x: this.touchStart.x, y: this.touchStart.y });
    
    this.touchStart = null;
    this.touchMove = null;
  }

  getDirection(angle) {
    if (angle > -45 && angle <= 45) return 'right';
    if (angle > 45 && angle <= 135) return 'down';
    if (angle > 135 || angle <= -135) return 'left';
    if (angle > -135 && angle <= -45) return 'up';
    return 'unknown';
  }

  on(event, handler) {
    if (!this.handlers[event]) {
      this.handlers[event] = [];
    }
    this.handlers[event].push(handler);
    return this;
  }

  off(event, handler) {
    if (this.handlers[event]) {
      this.handlers[event] = this.handlers[event].filter(h => h !== handler);
    }
    return this;
  }

  emit(event, data) {
    if (this.handlers[event]) {
      this.handlers[event].forEach(handler => handler(data));
    }
  }

  destroy() {
    this.handlers = {};
  }
}

/**
 * Create gesture-driven animations
 * @param {Element|string|Array} target - Target element(s)
 * @param {Object} options - Gesture animation options
 * @returns {Object} Gesture controller
 */
export function gesture(target, options = {}) {
  const resolvedTargets = resolveTarget(target);
  
  if (resolvedTargets.length === 0) {
    throw new Error('gesture requires a valid target');
  }

  const controllers = [];
  const recognizers = [];

  resolvedTargets.forEach(el => {
    const recognizer = new GestureRecognizer(el, options);
    recognizers.push(recognizer);

    if (options.swipe) {
      recognizer.on(GestureType.SWIPE, (data) => {
        if (data.direction === 'left' && options.swipe.left) {
          const ctrl = new AnimationController(el, options.swipe.left.effect, {
            timing: options.swipe.left.timing || { duration: 300 }
          });
          ctrl.create();
          ctrl.play();
          controllers.push(ctrl);
        }
        if (data.direction === 'right' && options.swipe.right) {
          const ctrl = new AnimationController(el, options.swipe.right.effect, {
            timing: options.swipe.right.timing || { duration: 300 }
          });
          ctrl.create();
          ctrl.play();
          controllers.push(ctrl);
        }
      });
    }

    if (options.tap && options.tap.effect) {
      recognizer.on(GestureType.TAP, () => {
        const ctrl = new AnimationController(el, options.tap.effect, {
          timing: options.tap.timing || { duration: 200 }
        });
        ctrl.create();
        ctrl.play();
        controllers.push(ctrl);
      });
    }

    if (options.longPress && options.longPress.effect) {
      recognizer.on(GestureType.LONG_PRESS, () => {
        const ctrl = new AnimationController(el, options.longPress.effect, {
          timing: options.longPress.timing || { duration: 300 }
        });
        ctrl.create();
        ctrl.play();
        controllers.push(ctrl);
      });
    }

    if (options.pan && options.pan.effect) {
      recognizer.on(GestureType.PAN, (data) => {
        el.style.transform = `translate(${data.deltaX}px, ${data.deltaY}px)`;
      });
    }
  });

  return {
    recognizers,
    controllers,
    
    on(event, handler) {
      recognizers.forEach(r => r.on(event, handler));
      return this;
    },
    
    off(event, handler) {
      recognizers.forEach(r => r.off(event, handler));
      return this;
    },
    
    destroy() {
      recognizers.forEach(r => r.destroy());
      controllers.forEach(c => c.destroy());
    }
  };
}

/**
 * Swipe gesture shortcut
 * @param {Element|string|Array} target - Target element(s)
 * @param {Object} options - Swipe options
 */
export function swipe(target, options = {}) {
  return gesture(target, {
    swipe: {
      left: options.onLeft,
      right: options.onRight,
      up: options.onUp,
      down: options.onDown
    }
  });
}

export default {
  gesture,
  swipe,
  GestureRecognizer,
  GestureType
};
