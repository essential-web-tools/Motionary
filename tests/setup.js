/**
 * Jest Test Setup for Motionary
 * Polyfills for Web Animations API in JSDOM environment
 */

// Polyfill matchMedia for reduced motion detection
if (typeof window.matchMedia === 'undefined') {
  window.matchMedia = function(query) {
    return {
      matches: false,
      media: query,
      onchange: null,
      addListener: function() {},
      removeListener: function() {},
      addEventListener: function() {},
      removeEventListener: function() {}
    };
  };
}

// Polyfill Element.animate for WAAPI in JSDOM
if (typeof Element.prototype.animate === 'undefined') {
  Element.prototype.animate = function(keyframes, options) {
    // Mock animation object for testing purposes
    const animation = {
      _keyframes: keyframes,
      _options: options,
      _currentTime: 0,
      _paused: false,
      _finished: false,
      currentTime: 0,
      playbackRate: 1,
      playState: 'idle',
      
      play: function() {
        this.playState = 'running';
        this._paused = false;
      },
      
      pause: function() {
        this.playState = 'paused';
        this._paused = true;
      },
      
      finish: function() {
        this.playState = 'finished';
        this._finished = true;
        this.currentTime = (this._options && this._options.duration) || 1000;
      },
      
      cancel: function() {
        this.playState = 'idle';
        this._finished = false;
        this.currentTime = 0;
      },
      
      reverse: function() {
        this.playbackRate *= -1;
      },
      
      finishPromise: null,
      
      finished: function() {
        if (!this.finishPromise) {
          this.finishPromise = new Promise((resolve) => {
            if (this._finished) {
              resolve(this);
            } else {
              // Simulate completion after a short delay for testing
              setTimeout(() => {
                this._finished = true;
                this.playState = 'finished';
                resolve(this);
              }, 10);
            }
          });
        }
        return this.finishPromise;
      },
      
      ready: Promise.resolve(this),
      
      onfinish: null,
      oncancel: null
    };
    
    return animation;
  };
}

// Polyfill getAnimations for document
if (typeof document.getAnimations === 'undefined') {
  document.getAnimations = function() {
    return [];
  };
}
