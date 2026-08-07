/**
 * Core Animation Engine
 * Built on Web Animations API (WAAPI)
 */

import { TargetResolver } from './TargetResolver.js';
import { Lifecycle } from './Lifecycle.js';
import { Registry } from './Registry.js';

/**
 * Main Animation Controller class
 * Wraps WAAPI Animation with enhanced lifecycle management
 */
export class AnimationController {
  constructor(target, effect, options = {}) {
    if (!target || !effect) {
      throw new Error('AnimationController requires target and effect');
    }

    this.target = TargetResolver.resolve(target);
    this.effect = effect;
    this.options = options;
    this.timing = options.timing || {};
    this.animations = [];
    this.state = 'idle'; // idle, running, paused, finished, destroyed
    this.lifecycle = new Lifecycle(this);
    this._destroyed = false;

    // Handle reduced motion preference (safe for SSR/testing)
    this.reducedMotion = typeof window !== 'undefined' && window.matchMedia 
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
      : false;
    
    if (this.reducedMotion && options.respectReducedMotion !== false) {
      this._applyReducedMotion();
    }
  }

  _applyReducedMotion() {
    // Simplify complex animations when reduced motion is preferred
    if (this.timing.duration && this.timing.duration > 300) {
      this.timing = { ...this.timing, duration: 300 };
    }
    if (this.timing.easing && this.timing.easing.includes('cubic-bezier')) {
      this.timing = { ...this.timing, easing: 'ease' };
    }
  }

  /**
   * Create the underlying WAAPI animation
   */
  create() {
    if (this._destroyed) {
      throw new Error('Cannot create animation on destroyed controller');
    }

    if (!this.effect.keyframes || this.effect.keyframes.length === 0) {
      throw new Error('Effect must have keyframes');
    }

    const defaultTiming = {
      duration: 1000,
      delay: 0,
      easing: 'ease',
      iterations: 1,
      direction: 'normal',
      fill: 'both',
      endDelay: 0
    };

    const timingOptions = { ...defaultTiming, ...this.timing };

    this.animations = this.target.map(element => {
      try {
        const animation = element.animate(this.effect.keyframes, timingOptions);
        animation.pause(); // Start paused, let play() control start
        return animation;
      } catch (e) {
        console.warn('Failed to create animation for element:', element, e);
        return null;
      }
    }).filter(Boolean);

    this.state = 'idle';
    return this;
  }

  /**
   * Play the animation
   */
  play() {
    if (this._destroyed) return this;
    
    if (this.animations.length === 0) {
      this.create();
    }

    this.animations.forEach(anim => {
      if (anim && anim.play) {
        anim.play();
      }
    });

    this.state = 'running';
    this.lifecycle.emit('play');
    return this;
  }

  /**
   * Pause the animation
   */
  pause() {
    if (this._destroyed) return this;

    this.animations.forEach(anim => {
      if (anim && anim.pause) {
        anim.pause();
      }
    });

    this.state = 'paused';
    this.lifecycle.emit('pause');
    return this;
  }

  /**
   * Resume the animation (alias for play when paused)
   */
  resume() {
    return this.play();
  }

  /**
   * Reverse the animation direction
   */
  reverse() {
    if (this._destroyed) return this;

    this.animations.forEach(anim => {
      if (anim && anim.reverse) {
        anim.reverse();
      }
    });

    this.lifecycle.emit('reverse');
    return this;
  }

  /**
   * Restart the animation from beginning
   */
  restart() {
    if (this._destroyed) return this;

    this.cancel();
    this.animations = [];
    this.create();
    this.play();

    this.lifecycle.emit('restart');
    return this;
  }

  /**
   * Finish the animation immediately
   */
  finish() {
    if (this._destroyed) return this;

    this.animations.forEach(anim => {
      if (anim && anim.finish) {
        anim.finish();
      }
    });

    this.state = 'finished';
    this.lifecycle.emit('finish');
    return this;
  }

  /**
   * Cancel the animation
   */
  cancel() {
    if (this._destroyed) return this;

    this.animations.forEach(anim => {
      if (anim && anim.cancel) {
        anim.cancel();
      }
    });

    this.state = 'idle';
    this.lifecycle.emit('cancel');
    return this;
  }

  /**
   * Destroy the animation and cleanup resources
   */
  destroy() {
    if (this._destroyed) return this;

    this.cancel();
    this.animations = [];
    this.lifecycle.destroy();
    this._destroyed = true;
    this.state = 'destroyed';
    
    return this;
  }

  /**
   * Get current playback time
   */
  getCurrentTime() {
    if (this.animations.length === 0) return 0;
    return this.animations[0]?.currentTime || 0;
  }

  /**
   * Set playback time
   */
  setCurrentTime(time) {
    this.animations.forEach(anim => {
      if (anim) anim.currentTime = time;
    });
    return this;
  }

  /**
   * Get playback rate
   */
  getPlaybackRate() {
    if (this.animations.length === 0) return 1;
    return this.animations[0]?.playbackRate || 1;
  }

  /**
   * Set playback rate
   */
  setPlaybackRate(rate) {
    this.animations.forEach(anim => {
      if (anim) anim.playbackRate = rate;
    });
    return this;
  }

  /**
   * Get animation ready promise
   */
  ready() {
    if (this.animations.length === 0) return Promise.reject(new Error('No animations created'));
    return this.animations[0].ready;
  }

  /**
   * Get animation finished promise
   */
  finished() {
    if (this.animations.length === 0) return Promise.reject(new Error('No animations created'));
    return this.animations[0].finished;
  }

  /**
   * Attach event listeners
   */
  on(event, callback) {
    this.lifecycle.on(event, callback);
    return this;
  }

  /**
   * Remove event listener
   */
  off(event, callback) {
    this.lifecycle.off(event, callback);
    return this;
  }
}
