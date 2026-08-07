/**
 * Motionary v1.0.0
 * A lightweight, modular animation library for the modern web.
 * Built on the Web Animations API
 * (c) 2026 Motionary Contributors
 * MIT License
 */

var Motionary = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.js
  var src_exports = {};
  __export(src_exports, {
    AnimationController: () => AnimationController,
    Lifecycle: () => Lifecycle2,
    Registry: () => Registry,
    TargetResolver: () => TargetResolver2,
    animate: () => animate,
    chain: () => chain2,
    default: () => src_default,
    getEffect: () => getEffect,
    getTrigger: () => getTrigger,
    group: () => group2,
    parallel: () => parallel2,
    registerEffect: () => registerEffect,
    registerTrigger: () => registerTrigger,
    sequence: () => sequence2,
    setReducedMotionPolicy: () => setReducedMotionPolicy,
    stagger: () => stagger2,
    timeline: () => timeline2,
    version: () => version
  });

  // src/core/TargetResolver.js
  var TargetResolver2 = class {
    /**
     * Resolve a target to an array of Elements
     * @param {string|Element|NodeList|HTMLCollection|Function|array} target
     * @returns {Element[]}
     */
    static resolve(target) {
      if (!target) {
        throw new Error("Target cannot be null or undefined");
      }
      if (typeof target === "string") {
        const elements = Array.from(document.querySelectorAll(target));
        if (elements.length === 0) {
          console.warn(`No elements found for selector: ${target}`);
        }
        return elements;
      }
      if (target instanceof Element) {
        return [target];
      }
      if (target instanceof NodeList || target instanceof HTMLCollection) {
        return Array.from(target);
      }
      if (typeof target === "function") {
        const result = target();
        return this.resolve(result);
      }
      if (Array.isArray(target)) {
        return target.filter((el) => el instanceof Element);
      }
      throw new Error(`Invalid target type: ${typeof target}`);
    }
    /**
     * Check if target is valid
     */
    static isValid(target) {
      try {
        const resolved = this.resolve(target);
        return resolved.length > 0;
      } catch {
        return false;
      }
    }
  };
  function resolveTarget(target) {
    return TargetResolver2.resolve(target);
  }

  // src/core/Lifecycle.js
  var Lifecycle2 = class {
    constructor(animation) {
      this.animation = animation;
      this.listeners = /* @__PURE__ */ new Map();
    }
    /**
     * Attach event listener
     * @param {string} event - Event name (play, pause, finish, cancel, etc.)
     * @param {Function} callback
     */
    on(event, callback) {
      if (!this.listeners.has(event)) {
        this.listeners.set(event, []);
      }
      this.listeners.get(event).push(callback);
      return this;
    }
    /**
     * Remove event listener
     * @param {string} event
     * @param {Function} callback
     */
    off(event, callback) {
      if (!this.listeners.has(event))
        return this;
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
      return this;
    }
    /**
     * Emit event
     * @param {string} event
     * @param {*} data
     */
    emit(event, data) {
      if (!this.listeners.has(event))
        return this;
      const callbacks = this.listeners.get(event);
      callbacks.forEach((callback) => {
        try {
          callback({ type: event, data, animation: this.animation });
        } catch (e) {
          console.error(`Error in lifecycle callback for ${event}:`, e);
        }
      });
      return this;
    }
    /**
     * Destroy and cleanup
     */
    destroy() {
      this.listeners.clear();
      return this;
    }
  };

  // src/core/Registry.js
  var effectRegistry = /* @__PURE__ */ new Map();
  var triggerRegistry = /* @__PURE__ */ new Map();
  var Registry = {
    /**
     * Register a custom effect
     * @param {string} name - Effect name
     * @param {Object} definition - Effect definition with keyframes
     */
    registerEffect(name, definition) {
      if (!name || typeof name !== "string") {
        throw new Error("Effect name must be a non-empty string");
      }
      if (!definition || !definition.keyframes) {
        throw new Error("Effect definition must include keyframes");
      }
      effectRegistry.set(name, definition);
      return this;
    },
    /**
     * Get a registered effect
     * @param {string} name
     * @returns {Object|null}
     */
    getEffect(name) {
      return effectRegistry.get(name) || null;
    },
    /**
     * Check if effect is registered
     * @param {string} name
     * @returns {boolean}
     */
    hasEffect(name) {
      return effectRegistry.has(name);
    },
    /**
     * Register a custom trigger
     * @param {string} name - Trigger name
     * @param {Object} definition - Trigger definition
     */
    registerTrigger(name, definition) {
      if (!name || typeof name !== "string") {
        throw new Error("Trigger name must be a non-empty string");
      }
      if (!definition || typeof definition.setup !== "function") {
        throw new Error("Trigger definition must include setup function");
      }
      triggerRegistry.set(name, definition);
      return this;
    },
    /**
     * Get a registered trigger
     * @param {string} name
     * @returns {Object|null}
     */
    getTrigger(name) {
      return triggerRegistry.get(name) || null;
    },
    /**
     * Check if trigger is registered
     * @param {string} name
     * @returns {boolean}
     */
    hasTrigger(name) {
      return triggerRegistry.has(name);
    },
    /**
     * List all registered effects
     * @returns {string[]}
     */
    listEffects() {
      return Array.from(effectRegistry.keys());
    },
    /**
     * List all registered triggers
     * @returns {string[]}
     */
    listTriggers() {
      return Array.from(triggerRegistry.keys());
    },
    /**
     * Clear all registrations (useful for testing)
     */
    clear() {
      effectRegistry.clear();
      triggerRegistry.clear();
      return this;
    }
  };

  // src/core/AnimationController.js
  var AnimationController = class {
    constructor(target, effect, options = {}) {
      if (!target || !effect) {
        throw new Error("AnimationController requires target and effect");
      }
      this.target = TargetResolver2.resolve(target);
      this.effect = effect;
      this.options = options;
      this.timing = options.timing || {};
      this.animations = [];
      this.state = "idle";
      this.lifecycle = new Lifecycle2(this);
      this._destroyed = false;
      this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (this.reducedMotion && options.respectReducedMotion !== false) {
        this._applyReducedMotion();
      }
    }
    _applyReducedMotion() {
      if (this.timing.duration && this.timing.duration > 300) {
        this.timing = { ...this.timing, duration: 300 };
      }
      if (this.timing.easing && this.timing.easing.includes("cubic-bezier")) {
        this.timing = { ...this.timing, easing: "ease" };
      }
    }
    /**
     * Create the underlying WAAPI animation
     */
    create() {
      if (this._destroyed) {
        throw new Error("Cannot create animation on destroyed controller");
      }
      if (!this.effect.keyframes || this.effect.keyframes.length === 0) {
        throw new Error("Effect must have keyframes");
      }
      const defaultTiming = {
        duration: 1e3,
        delay: 0,
        easing: "ease",
        iterations: 1,
        direction: "normal",
        fill: "both",
        endDelay: 0
      };
      const timingOptions = { ...defaultTiming, ...this.timing };
      this.animations = this.target.map((element) => {
        try {
          const animation = element.animate(this.effect.keyframes, timingOptions);
          animation.pause();
          return animation;
        } catch (e) {
          console.warn("Failed to create animation for element:", element, e);
          return null;
        }
      }).filter(Boolean);
      this.state = "idle";
      return this;
    }
    /**
     * Play the animation
     */
    play() {
      if (this._destroyed)
        return this;
      if (this.animations.length === 0) {
        this.create();
      }
      this.animations.forEach((anim) => {
        if (anim && anim.play) {
          anim.play();
        }
      });
      this.state = "running";
      this.lifecycle.emit("play");
      return this;
    }
    /**
     * Pause the animation
     */
    pause() {
      if (this._destroyed)
        return this;
      this.animations.forEach((anim) => {
        if (anim && anim.pause) {
          anim.pause();
        }
      });
      this.state = "paused";
      this.lifecycle.emit("pause");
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
      if (this._destroyed)
        return this;
      this.animations.forEach((anim) => {
        if (anim && anim.reverse) {
          anim.reverse();
        }
      });
      this.lifecycle.emit("reverse");
      return this;
    }
    /**
     * Restart the animation from beginning
     */
    restart() {
      if (this._destroyed)
        return this;
      this.cancel();
      this.animations = [];
      this.create();
      this.play();
      this.lifecycle.emit("restart");
      return this;
    }
    /**
     * Finish the animation immediately
     */
    finish() {
      if (this._destroyed)
        return this;
      this.animations.forEach((anim) => {
        if (anim && anim.finish) {
          anim.finish();
        }
      });
      this.state = "finished";
      this.lifecycle.emit("finish");
      return this;
    }
    /**
     * Cancel the animation
     */
    cancel() {
      if (this._destroyed)
        return this;
      this.animations.forEach((anim) => {
        if (anim && anim.cancel) {
          anim.cancel();
        }
      });
      this.state = "idle";
      this.lifecycle.emit("cancel");
      return this;
    }
    /**
     * Destroy the animation and cleanup resources
     */
    destroy() {
      if (this._destroyed)
        return this;
      this.cancel();
      this.animations = [];
      this.lifecycle.destroy();
      this._destroyed = true;
      this.state = "destroyed";
      return this;
    }
    /**
     * Get current playback time
     */
    getCurrentTime() {
      if (this.animations.length === 0)
        return 0;
      return this.animations[0]?.currentTime || 0;
    }
    /**
     * Set playback time
     */
    setCurrentTime(time) {
      this.animations.forEach((anim) => {
        if (anim)
          anim.currentTime = time;
      });
      return this;
    }
    /**
     * Get playback rate
     */
    getPlaybackRate() {
      if (this.animations.length === 0)
        return 1;
      return this.animations[0]?.playbackRate || 1;
    }
    /**
     * Set playback rate
     */
    setPlaybackRate(rate) {
      this.animations.forEach((anim) => {
        if (anim)
          anim.playbackRate = rate;
      });
      return this;
    }
    /**
     * Get animation ready promise
     */
    ready() {
      if (this.animations.length === 0)
        return Promise.reject(new Error("No animations created"));
      return this.animations[0].ready;
    }
    /**
     * Get animation finished promise
     */
    finished() {
      if (this.animations.length === 0)
        return Promise.reject(new Error("No animations created"));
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
  };

  // src/triggers/load.js
  var load = {
    name: "load",
    /**
     * Setup function for load trigger
     * @param {Element[]} targets - Target elements
     * @param {Function} playAnimation - Function to play the animation
     * @param {Object} options - Trigger options
     * @returns {Function} Cleanup function
     */
    setup(targets, playAnimation, options = {}) {
      const { delay = 0 } = options;
      const handleLoad = () => {
        setTimeout(() => {
          playAnimation();
        }, delay);
      };
      if (document.readyState === "complete" || document.readyState === "interactive") {
        handleLoad();
      } else {
        window.addEventListener("load", handleLoad, { once: true });
      }
      return () => {
        window.removeEventListener("load", handleLoad);
      };
    }
  };

  // src/triggers/hover.js
  var hover = {
    name: "hover",
    /**
     * Setup function for hover trigger
     * @param {Element[]} targets - Target elements
     * @param {Function} playAnimation - Function to play the animation
     * @param {Object} options - Trigger options
     * @returns {Function} Cleanup function
     */
    setup(targets, playAnimation, options = {}) {
      const {
        once = false,
        // Only trigger once per element
        reverse = true,
        // Reverse animation on leave
        delay = 0
        // Delay before playing
      } = options;
      const playedElements = /* @__PURE__ */ new WeakSet();
      const timers = /* @__PURE__ */ new Map();
      const handleEnter = (element) => {
        if (timers.has(element)) {
          clearTimeout(timers.get(element));
          timers.delete(element);
        }
        if (once && playedElements.has(element)) {
          return;
        }
        const timer = setTimeout(() => {
          playAnimation(element);
          if (once) {
            playedElements.add(element);
          }
        }, delay);
        timers.set(element, timer);
      };
      const handleLeave = (element) => {
        if (timers.has(element)) {
          clearTimeout(timers.get(element));
          timers.delete(element);
        }
        if (reverse && (!once || !playedElements.has(element))) {
        }
      };
      targets.forEach((element) => {
        element.addEventListener("mouseenter", () => handleEnter(element));
        element.addEventListener("mouseleave", () => handleLeave(element));
      });
      return () => {
        targets.forEach((element) => {
          element.removeEventListener("mouseenter", () => handleEnter(element));
          element.removeEventListener("mouseleave", () => handleLeave(element));
        });
        timers.forEach((timer) => clearTimeout(timer));
        timers.clear();
      };
    }
  };

  // src/triggers/click.js
  var click = {
    name: "click",
    /**
     * Setup function for click trigger
     * @param {Element[]} targets - Target elements
     * @param {Function} playAnimation - Function to play the animation
     * @param {Object} options - Trigger options
     * @returns {Function} Cleanup function
     */
    setup(targets, playAnimation, options = {}) {
      const {
        once = false,
        // Only trigger once per element
        toggle = false,
        // Toggle between play and cancel
        delay = 0
        // Delay before playing
      } = options;
      const playedElements = /* @__PURE__ */ new WeakSet();
      const toggledState = /* @__PURE__ */ new WeakMap();
      const timers = /* @__PURE__ */ new Map();
      const handleClick = (element) => {
        if (timers.has(element)) {
          clearTimeout(timers.get(element));
          timers.delete(element);
        }
        const timer = setTimeout(() => {
          if (once && playedElements.has(element)) {
            return;
          }
          if (toggle) {
            const isPlaying = toggledState.get(element) || false;
            if (isPlaying) {
              toggledState.set(element, false);
            } else {
              playAnimation(element);
              toggledState.set(element, true);
            }
          } else {
            playAnimation(element);
            if (once) {
              playedElements.add(element);
            }
          }
        }, delay);
        timers.set(element, timer);
      };
      targets.forEach((element) => {
        element.addEventListener("click", () => handleClick(element));
      });
      return () => {
        targets.forEach((element) => {
          element.removeEventListener("click", () => handleClick(element));
        });
        timers.forEach((timer) => clearTimeout(timer));
        timers.clear();
      };
    }
  };

  // src/triggers/focus.js
  var focus = {
    name: "focus",
    /**
     * Setup function for focus trigger
     * @param {Element[]} targets - Target elements
     * @param {Function} playAnimation - Function to play the animation
     * @param {Object} options - Trigger options
     * @returns {Function} Cleanup function
     */
    setup(targets, playAnimation, options = {}) {
      const {
        once = false,
        // Only trigger once per element
        blur = false,
        // Also animate on blur
        delay = 0
        // Delay before playing
      } = options;
      const playedElements = /* @__PURE__ */ new WeakSet();
      const timers = /* @__PURE__ */ new Map();
      const handleFocus = (element) => {
        if (timers.has(element)) {
          clearTimeout(timers.get(element));
          timers.delete(element);
        }
        if (once && playedElements.has(element)) {
          return;
        }
        const timer = setTimeout(() => {
          playAnimation(element);
          if (once) {
            playedElements.add(element);
          }
        }, delay);
        timers.set(element, timer);
      };
      const handleBlur = (element) => {
        if (blur) {
          playAnimation(element);
        }
      };
      targets.forEach((element) => {
        element.addEventListener("focus", () => handleFocus(element));
        if (blur) {
          element.addEventListener("blur", () => handleBlur(element));
        }
      });
      return () => {
        targets.forEach((element) => {
          element.removeEventListener("focus", () => handleFocus(element));
          if (blur) {
            element.removeEventListener("blur", () => handleBlur(element));
          }
        });
        timers.forEach((timer) => clearTimeout(timer));
        timers.clear();
      };
    }
  };

  // src/triggers/intersection.js
  var intersection = {
    name: "intersection",
    /**
     * Setup function for intersection trigger
     * @param {Element[]} targets - Target elements
     * @param {Function} playAnimation - Function to play the animation
     * @param {Object} options - Trigger options
     * @returns {Function} Cleanup function
     */
    setup(targets, playAnimation, options = {}) {
      const {
        threshold = 0.1,
        // Percentage of element visible to trigger
        root = null,
        // Root element for intersection (null = viewport)
        rootMargin = "0px",
        // Margin around root
        once = true,
        // Only trigger once per element
        replay = false,
        // Replay on re-entry (opposite of once)
        enter = true,
        // Trigger on enter
        leave = false
        // Trigger on leave
      } = options;
      const playedElements = /* @__PURE__ */ new WeakSet();
      const observerOptions = {
        threshold: Array.isArray(threshold) ? threshold : [threshold],
        root,
        rootMargin
      };
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const element = entry.target;
          if (enter && entry.isIntersecting) {
            if (once && playedElements.has(element)) {
              return;
            }
            playAnimation(element);
            if (once) {
              playedElements.add(element);
              observer.unobserve(element);
            }
          }
          if (leave && !entry.isIntersecting) {
            if (!once || playedElements.has(element)) {
              playAnimation(element);
            }
          }
        });
      }, observerOptions);
      targets.forEach((element) => {
        observer.observe(element);
      });
      return () => {
        targets.forEach((element) => {
          observer.unobserve(element);
        });
        observer.disconnect();
      };
    }
  };

  // src/triggers/resize.js
  var resize = {
    name: "resize",
    /**
     * Setup function for resize trigger
     * @param {Element[]} targets - Target elements
     * @param {Function} playAnimation - Function to play the animation
     * @param {Object} options - Trigger options
     * @returns {Function} Cleanup function
     */
    setup(targets, playAnimation, options = {}) {
      const {
        once = false,
        // Only trigger once
        delay = 100,
        // Debounce delay
        target = "window"
        // 'window' or element index
      } = options;
      const playedElements = /* @__PURE__ */ new WeakSet();
      let timer = null;
      const handleResize = () => {
        if (timer) {
          clearTimeout(timer);
        }
        timer = setTimeout(() => {
          targets.forEach((element, index) => {
            if (once && playedElements.has(element)) {
              return;
            }
            playAnimation(element);
            if (once) {
              playedElements.add(element);
            }
          });
        }, delay);
      };
      if (target === "window") {
        window.addEventListener("resize", handleResize);
      } else if (typeof target === "number" && targets[target]) {
        targets[target].addEventListener("resize", handleResize);
      }
      return () => {
        if (target === "window") {
          window.removeEventListener("resize", handleResize);
        } else if (typeof target === "number" && targets[target]) {
          targets[target].removeEventListener("resize", handleResize);
        }
        if (timer) {
          clearTimeout(timer);
        }
      };
    }
  };

  // src/triggers/keyboard.js
  var keyboard = {
    name: "keyboard",
    /**
     * Setup function for keyboard trigger
     * @param {Element[]} targets - Target elements
     * @param {Function} playAnimation - Function to play the animation
     * @param {Object} options - Trigger options
     * @returns {Function} Cleanup function
     */
    setup(targets, playAnimation, options = {}) {
      const {
        key = null,
        // Specific key to listen for (null = any key)
        event = "keydown",
        // 'keydown', 'keyup', 'keypress'
        once = false,
        // Only trigger once
        targetElement = null
        // Element to attach listener to (default: window)
      } = options;
      const playedElements = /* @__PURE__ */ new WeakSet();
      const handleKey = (e) => {
        if (key && e.key !== key) {
          return;
        }
        targets.forEach((element) => {
          if (once && playedElements.has(element)) {
            return;
          }
          playAnimation(element);
          if (once) {
            playedElements.add(element);
          }
        });
      };
      const listenTarget = targetElement || window;
      listenTarget.addEventListener(event, handleKey);
      return () => {
        listenTarget.removeEventListener(event, handleKey);
      };
    }
  };

  // src/triggers/manual.js
  var manual = {
    name: "manual",
    /**
     * Setup function for manual trigger
     * Animation is created but not automatically played
     * @param {Element[]} targets - Target elements
     * @param {Function} playAnimation - Function to play the animation
     * @param {Object} options - Trigger options
     * @returns {Function} Cleanup function
     */
    setup(targets, playAnimation, options = {}) {
      return () => {
      };
    }
  };

  // src/composition/sequence.js
  function sequence2(animations) {
    if (!Array.isArray(animations) || animations.length === 0) {
      throw new Error("Sequence requires a non-empty array of animations");
    }
    const controllers = [];
    let currentIndex = 0;
    const setupControllers = () => {
      animations.forEach((config) => {
        if (config instanceof AnimationController) {
          controllers.push(config);
        } else if (config && config.target && config.effect) {
          const controller = new AnimationController(config.target, config.effect, config);
          controllers.push(controller);
        }
      });
    };
    const playNext = () => {
      if (currentIndex >= controllers.length) {
        return Promise.resolve();
      }
      const controller = controllers[currentIndex];
      currentIndex++;
      return controller.play().finished().then(() => playNext());
    };
    return {
      /**
       * Play the sequence
       */
      play() {
        if (controllers.length === 0) {
          setupControllers();
        }
        playNext();
        return this;
      },
      /**
       * Pause all animations
       */
      pause() {
        controllers.forEach((c) => c.pause());
        return this;
      },
      /**
       * Resume all animations
       */
      resume() {
        controllers.forEach((c) => c.resume());
        return this;
      },
      /**
       * Cancel all animations
       */
      cancel() {
        controllers.forEach((c) => c.cancel());
        currentIndex = 0;
        return this;
      },
      /**
       * Finish all animations
       */
      finish() {
        controllers.forEach((c) => c.finish());
        return this;
      },
      /**
       * Destroy all animations
       */
      destroy() {
        controllers.forEach((c) => c.destroy());
        controllers.length = 0;
        return this;
      },
      /**
       * Get all controllers
       */
      get controllers() {
        return [...controllers];
      }
    };
  }

  // src/composition/parallel.js
  function parallel2(animations) {
    if (!Array.isArray(animations) || animations.length === 0) {
      throw new Error("Parallel requires a non-empty array of animations");
    }
    const controllers = [];
    const setupControllers = () => {
      animations.forEach((config) => {
        if (config instanceof AnimationController) {
          controllers.push(config);
        } else if (config && config.target && config.effect) {
          const controller = new AnimationController(config.target, config.effect, config);
          controllers.push(controller);
        }
      });
    };
    return {
      /**
       * Play all animations simultaneously
       */
      play() {
        if (controllers.length === 0) {
          setupControllers();
        }
        controllers.forEach((c) => c.play());
        return this;
      },
      /**
       * Pause all animations
       */
      pause() {
        controllers.forEach((c) => c.pause());
        return this;
      },
      /**
       * Resume all animations
       */
      resume() {
        controllers.forEach((c) => c.resume());
        return this;
      },
      /**
       * Cancel all animations
       */
      cancel() {
        controllers.forEach((c) => c.cancel());
        return this;
      },
      /**
       * Finish all animations
       */
      finish() {
        controllers.forEach((c) => c.finish());
        return this;
      },
      /**
       * Destroy all animations
       */
      destroy() {
        controllers.forEach((c) => c.destroy());
        controllers.length = 0;
        return this;
      },
      /**
       * Get all controllers
       */
      get controllers() {
        return [...controllers];
      },
      /**
       * Wait for all animations to finish
       */
      finished() {
        if (controllers.length === 0) {
          return Promise.resolve();
        }
        return Promise.all(controllers.map((c) => c.finished().catch(() => {
        })));
      }
    };
  }

  // src/composition/stagger.js
  function stagger2(options) {
    const {
      target,
      effect,
      delay = 100,
      timing = {},
      from = "start"
    } = options;
    if (!target || !effect) {
      throw new Error("Stagger requires target and effect");
    }
    let elements = [];
    if (typeof target === "string") {
      elements = Array.from(document.querySelectorAll(target));
    } else if (target instanceof Element) {
      elements = [target];
    } else if (Array.isArray(target)) {
      elements = target.filter((el) => el instanceof Element);
    } else if (target instanceof NodeList) {
      elements = Array.from(target);
    }
    if (elements.length === 0) {
      throw new Error("No valid target elements found for stagger");
    }
    const delays = /* @__PURE__ */ new Map();
    if (from === "start") {
      elements.forEach((el, i) => delays.set(el, i * delay));
    } else if (from === "end") {
      elements.forEach((el, i) => delays.set(el, (elements.length - 1 - i) * delay));
    } else if (from === "center") {
      const center = Math.floor(elements.length / 2);
      elements.forEach((el, i) => {
        const distanceFromCenter = Math.abs(i - center);
        delays.set(el, distanceFromCenter * delay);
      });
    } else if (from === "random") {
      elements.forEach((el) => {
        delays.set(el, Math.random() * delay * elements.length);
      });
    }
    const controllers = elements.map((element) => {
      const elementDelay = delays.get(element);
      const elementTiming = { ...timing, delay: elementDelay };
      return new AnimationController(element, effect, { ...options, timing: elementTiming });
    });
    return {
      /**
       * Play all staggered animations
       */
      play() {
        controllers.forEach((c) => c.play());
        return this;
      },
      /**
       * Pause all animations
       */
      pause() {
        controllers.forEach((c) => c.pause());
        return this;
      },
      /**
       * Resume all animations
       */
      resume() {
        controllers.forEach((c) => c.resume());
        return this;
      },
      /**
       * Cancel all animations
       */
      cancel() {
        controllers.forEach((c) => c.cancel());
        return this;
      },
      /**
       * Finish all animations
       */
      finish() {
        controllers.forEach((c) => c.finish());
        return this;
      },
      /**
       * Destroy all animations
       */
      destroy() {
        controllers.forEach((c) => c.destroy());
        controllers.length = 0;
        return this;
      },
      /**
       * Get all controllers
       */
      get controllers() {
        return [...controllers];
      },
      /**
       * Get number of elements
       */
      get length() {
        return controllers.length;
      }
    };
  }

  // src/composition/chain.js
  function chain2(animations) {
    if (!Array.isArray(animations) || animations.length === 0) {
      throw new Error("Chain requires a non-empty array of animations");
    }
    const controllers = [];
    let currentIndex = 0;
    let isComplete = false;
    const setupControllers = () => {
      animations.forEach((config) => {
        if (config instanceof AnimationController) {
          controllers.push(config);
        } else if (config && config.target && config.effect) {
          const controller = new AnimationController(config.target, config.effect, config);
          controllers.push(controller);
        }
      });
    };
    const playNext = () => {
      if (currentIndex >= controllers.length) {
        isComplete = true;
        return Promise.resolve();
      }
      const controller = controllers[currentIndex];
      return controller.play().finished().then(() => {
        currentIndex++;
        return playNext();
      }).catch(() => {
        currentIndex++;
        return playNext();
      });
    };
    return {
      /**
       * Start the chain
       */
      play() {
        if (controllers.length === 0) {
          setupControllers();
        }
        playNext();
        return this;
      },
      /**
       * Go to specific index in chain
       */
      goTo(index) {
        if (index < 0 || index >= controllers.length) {
          return this;
        }
        for (let i = 0; i <= currentIndex; i++) {
          if (controllers[i])
            controllers[i].cancel();
        }
        currentIndex = index;
        playNext();
        return this;
      },
      /**
       * Go to next animation in chain
       */
      next() {
        if (currentIndex < controllers.length) {
          this.goTo(currentIndex);
        }
        return this;
      },
      /**
       * Check if chain is complete
       */
      get isComplete() {
        return isComplete;
      },
      /**
       * Get current index
       */
      get currentIndex() {
        return currentIndex;
      },
      /**
       * Get total length
       */
      get length() {
        return controllers.length;
      },
      /**
       * Pause current animation
       */
      pause() {
        if (controllers[currentIndex]) {
          controllers[currentIndex].pause();
        }
        return this;
      },
      /**
       * Resume current animation
       */
      resume() {
        if (controllers[currentIndex]) {
          controllers[currentIndex].resume();
        }
        return this;
      },
      /**
       * Cancel entire chain
       */
      cancel() {
        controllers.forEach((c) => c.cancel());
        currentIndex = 0;
        isComplete = false;
        return this;
      },
      /**
       * Finish entire chain
       */
      finish() {
        controllers.forEach((c) => c.finish());
        currentIndex = controllers.length;
        isComplete = true;
        return this;
      },
      /**
       * Destroy entire chain
       */
      destroy() {
        controllers.forEach((c) => c.destroy());
        controllers.length = 0;
        return this;
      },
      /**
       * Get all controllers
       */
      get controllers() {
        return [...controllers];
      }
    };
  }

  // src/composition/group.js
  function group2(animations) {
    if (!Array.isArray(animations)) {
      throw new Error("Group requires an array of animations");
    }
    const controllers = [];
    const addAnimations = (items) => {
      items.forEach((item) => {
        if (!item)
          return;
        if (item instanceof AnimationController) {
          controllers.push(item);
        } else if (item.controllers) {
          item.controllers.forEach((c) => controllers.push(c));
        } else if (item.target && item.effect) {
          const controller = new AnimationController(item.target, item.effect, item);
          controllers.push(controller);
        }
      });
    };
    addAnimations(animations);
    return {
      /**
       * Play all animations in group
       */
      play() {
        controllers.forEach((c) => c.play());
        return this;
      },
      /**
       * Pause all animations in group
       */
      pause() {
        controllers.forEach((c) => c.pause());
        return this;
      },
      /**
       * Resume all animations in group
       */
      resume() {
        controllers.forEach((c) => c.resume());
        return this;
      },
      /**
       * Reverse all animations in group
       */
      reverse() {
        controllers.forEach((c) => c.reverse());
        return this;
      },
      /**
       * Cancel all animations in group
       */
      cancel() {
        controllers.forEach((c) => c.cancel());
        return this;
      },
      /**
       * Finish all animations in group
       */
      finish() {
        controllers.forEach((c) => c.finish());
        return this;
      },
      /**
       * Destroy all animations in group
       */
      destroy() {
        controllers.forEach((c) => c.destroy());
        controllers.length = 0;
        return this;
      },
      /**
       * Add more animations to group
       */
      add(...items) {
        addAnimations(items);
        return this;
      },
      /**
       * Remove a controller from group
       */
      remove(controller) {
        const index = controllers.indexOf(controller);
        if (index > -1) {
          controllers.splice(index, 1);
        }
        return this;
      },
      /**
       * Get all controllers
       */
      get controllers() {
        return [...controllers];
      },
      /**
       * Get number of animations in group
       */
      get length() {
        return controllers.length;
      },
      /**
       * Check if group is empty
       */
      isEmpty() {
        return controllers.length === 0;
      },
      /**
       * Clear all animations from group
       */
      clear() {
        controllers.forEach((c) => c.destroy());
        controllers.length = 0;
        return this;
      }
    };
  }

  // src/composition/Timeline.js
  var StepType = {
    TO: "to",
    FROM: "from",
    WAIT: "wait",
    LABEL: "label",
    PARALLEL: "parallel",
    STAGGER: "stagger"
  };
  function timeline2(options = {}) {
    const defaultDuration = options.defaultDuration || 1e3;
    const defaultEasing = options.defaultEasing || "ease";
    const steps = [];
    let labels = {};
    let isPlaying = false;
    let isPaused = false;
    let currentTime = 0;
    let animationControllers = [];
    let currentLabel = null;
    function getStartTime() {
      if (steps.length === 0)
        return 0;
      const lastStep = steps[steps.length - 1];
      let startTime = lastStep.startTime + (lastStep.duration || 0);
      if (currentLabel && labels[currentLabel] !== void 0) {
        startTime = Math.max(startTime, labels[currentLabel]);
      }
      return startTime;
    }
    function addStep(step) {
      steps.push(step);
      return api;
    }
    function play() {
      if (isPlaying) {
        destroy();
      }
      isPlaying = true;
      isPaused = false;
      animationControllers = [];
      const promises = steps.map((step, index) => {
        if (step.type === StepType.WAIT) {
          return Promise.resolve();
        }
        if (step.type === StepType.LABEL) {
          return Promise.resolve();
        }
        try {
          const config = {
            target: step.target,
            effect: step.effect,
            trigger: "manual",
            timing: {
              delay: step.startTime,
              duration: step.duration || defaultDuration,
              easing: step.easing || defaultEasing,
              fill: step.fill || "both",
              ...step.timing
            }
          };
          if (step.type === StepType.FROM) {
            config.reverse = true;
          }
          const controller = new AnimationController(config.target, config.effect, config);
          animationControllers.push(controller);
          controller.play();
          return controller.finished();
        } catch (error) {
          console.error("Timeline error:", error);
          return Promise.resolve();
        }
      });
      return Promise.all(promises).then(() => {
        isPlaying = false;
        return api;
      });
    }
    function pause() {
      if (!isPlaying || isPaused)
        return api;
      isPaused = true;
      animationControllers.forEach((controller) => {
        try {
          controller.pause();
        } catch (e) {
        }
      });
      return api;
    }
    function resume() {
      if (!isPaused)
        return api;
      isPaused = false;
      animationControllers.forEach((controller) => {
        try {
          controller.resume();
        } catch (e) {
        }
      });
      return api;
    }
    function cancel() {
      animationControllers.forEach((controller) => {
        try {
          controller.cancel();
        } catch (e) {
        }
      });
      isPlaying = false;
      isPaused = false;
      currentTime = 0;
      return api;
    }
    function finish() {
      animationControllers.forEach((controller) => {
        try {
          controller.finish();
        } catch (e) {
        }
      });
      isPlaying = false;
      isPaused = false;
      return api;
    }
    function destroy() {
      animationControllers.forEach((controller) => {
        try {
          controller.destroy();
        } catch (e) {
        }
      });
      animationControllers = [];
      isPlaying = false;
      isPaused = false;
      currentTime = 0;
      return api;
    }
    function getTotalDuration() {
      if (steps.length === 0)
        return 0;
      const lastStep = steps[steps.length - 1];
      return lastStep.startTime + (lastStep.duration || 0);
    }
    function seek(time) {
      currentTime = Math.max(0, Math.min(time, getTotalDuration()));
      animationControllers.forEach((controller, index) => {
        const step = steps.find((s) => s.controller === controller);
        if (!step)
          return;
        const stepStart = step.startTime;
        const stepEnd = stepStart + (step.duration || defaultDuration);
        try {
          if (currentTime < stepStart) {
            controller.cancel();
          } else if (currentTime >= stepEnd) {
            controller.finish();
          } else {
            const progress = (currentTime - stepStart) / (step.duration || defaultDuration);
            controller.play();
          }
        } catch (e) {
        }
      });
      return api;
    }
    const api = {
      /**
       * Animate an element TO its final state
       * @param {Element|string|Array} target - Target element(s)
       * @param {Object} config - Animation configuration
       * @param {Object} [config.effect] - Effect to apply
       * @param {Object} [config.timing] - Timing options
       * @param {number} [config.duration] - Duration override
       * @param {string} [config.easing] - Easing override
       * @returns {Timeline} Timeline instance for chaining
       */
      to(target, config = {}) {
        const startTime = getStartTime();
        const duration = config.duration || config.timing?.duration || defaultDuration;
        const easing = config.easing || config.timing?.easing || defaultEasing;
        const fill = config.fill || config.timing?.fill || "both";
        addStep({
          type: StepType.TO,
          target: resolveTarget(target),
          effect: config.effect,
          startTime,
          duration,
          easing,
          fill,
          timing: config.timing || {}
        });
        return api;
      },
      /**
       * Animate an element FROM its initial state (reverse animation)
       * @param {Element|string|Array} target - Target element(s)
       * @param {Object} config - Animation configuration
       * @returns {Timeline} Timeline instance for chaining
       */
      from(target, config = {}) {
        const startTime = getStartTime();
        const duration = config.duration || config.timing?.duration || defaultDuration;
        const easing = config.easing || config.timing?.easing || defaultEasing;
        const fill = config.fill || config.timing?.fill || "both";
        addStep({
          type: StepType.FROM,
          target: resolveTarget(target),
          effect: config.effect,
          startTime,
          duration,
          easing,
          fill,
          timing: config.timing || {},
          reverse: true
        });
        return api;
      },
      /**
       * Add a wait/delay in the timeline
       * @param {number} duration - Duration to wait in ms
       * @returns {Timeline} Timeline instance for chaining
       */
      wait(duration) {
        const startTime = getStartTime();
        addStep({
          type: StepType.WAIT,
          startTime,
          duration: duration || 0
        });
        return api;
      },
      /**
       * Add a label marker for seeking
       * @param {string} name - Label name
       * @returns {Timeline} Timeline instance for chaining
       */
      label(name) {
        const currentTime2 = getStartTime();
        labels[name] = currentTime2;
        addStep({
          type: StepType.LABEL,
          name,
          startTime: currentTime2,
          duration: 0
        });
        return api;
      },
      /**
       * Set the current label context (subsequent animations align to this label)
       * @param {string} name - Label name
       * @returns {Timeline} Timeline instance for chaining
       */
      at(name) {
        if (labels[name] !== void 0) {
          currentLabel = name;
        } else {
          currentLabel = name;
          labels[name] = getStartTime();
        }
        return api;
      },
      /**
       * Add parallel animations within the timeline
       * @param {Function} callback - Function to define parallel steps
       * @returns {Timeline} Timeline instance for chaining
       */
      parallel(callback) {
        if (typeof callback !== "function") {
          throw new Error("Timeline.parallel() requires a callback function");
        }
        const startTime = getStartTime();
        const subTimeline = timeline2({ defaultDuration, defaultEasing });
        callback(subTimeline);
        subTimeline.getSteps().forEach((step) => {
          if (step.type !== StepType.LABEL) {
            addStep({
              ...step,
              startTime: startTime + step.startTime
            });
          }
        });
        return api;
      },
      // Playback controls
      play,
      pause,
      resume,
      cancel,
      finish,
      destroy,
      seek,
      // Inspection
      getTotalDuration,
      /**
       * Get all steps (for internal use)
       * @returns {Array} Array of steps
       */
      getSteps() {
        return [...steps];
      },
      /**
       * Check if timeline is currently playing
       * @returns {boolean}
       */
      get isPlaying() {
        return isPlaying && !isPaused;
      },
      /**
       * Check if timeline is paused
       * @returns {boolean}
       */
      get isPaused() {
        return isPaused;
      },
      /**
       * Get current playback position
       * @returns {number} Current time in ms
       */
      getCurrentTime() {
        return currentTime;
      }
    };
    return api;
  }

  // src/index.js
  var builtInTriggers = {
    load,
    hover,
    click,
    focus,
    intersection,
    scroll: intersection,
    // alias
    resize,
    keyboard,
    manual
  };
  Object.entries(builtInTriggers).forEach(([name, trigger]) => {
    Registry.registerTrigger(name, trigger);
  });
  function animate(options) {
    const {
      target,
      effect,
      trigger = "manual",
      timing = {},
      autoStart = true,
      respectReducedMotion = true
    } = options;
    if (!target) {
      throw new Error("animate requires a target");
    }
    if (!effect) {
      throw new Error("animate requires an effect");
    }
    let effectDef = effect;
    if (typeof effect === "string") {
      effectDef = Registry.getEffect(effect);
      if (!effectDef) {
        throw new Error(`Unknown effect: ${effect}`);
      }
    }
    const controller = new AnimationController(target, effectDef, {
      timing,
      autoStart,
      respectReducedMotion
    });
    controller.create();
    let triggerConfig = trigger;
    if (typeof trigger === "string") {
      triggerConfig = { type: trigger };
    }
    const triggerType = triggerConfig.type || "manual";
    const triggerDef = Registry.getTrigger(triggerType);
    if (!triggerDef) {
      if (triggerType !== "manual") {
        console.warn(`Unknown trigger: ${triggerType}. Animation will not auto-play.`);
      }
      if (autoStart && triggerType === "manual") {
        controller.play();
      }
      return controller;
    }
    const targets = Array.isArray(controller.target) ? controller.target : [controller.target];
    const cleanup = triggerDef.setup(targets, (element) => {
      if (element) {
        const elementController = new AnimationController(element, effectDef, {
          timing,
          autoStart: true,
          respectReducedMotion
        });
        elementController.create();
        elementController.play();
      } else {
        controller.play();
      }
    }, triggerConfig);
    if (cleanup && typeof cleanup === "function") {
      controller._triggerCleanup = cleanup;
    }
    if (triggerType !== "manual" && !autoStart) {
      controller.cancel();
    }
    return controller;
  }
  function registerEffect(name, definition) {
    return Registry.registerEffect(name, definition);
  }
  function registerTrigger(name, definition) {
    return Registry.registerTrigger(name, definition);
  }
  function getEffect(name) {
    return Registry.getEffect(name);
  }
  function getTrigger(name) {
    return Registry.getTrigger(name);
  }
  function setReducedMotionPolicy(policy) {
    console.log(`Reduced motion policy set to: ${policy}`);
  }
  var version = "1.0.0";
  var src_default = {
    animate,
    registerEffect,
    registerTrigger,
    getEffect,
    getTrigger,
    setReducedMotionPolicy,
    AnimationController,
    TargetResolver,
    Lifecycle,
    Registry,
    sequence,
    parallel,
    stagger,
    chain,
    group,
    timeline,
    version
  };
  return __toCommonJS(src_exports);
})();
//# sourceMappingURL=motionary.js.map
