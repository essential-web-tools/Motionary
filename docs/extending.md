# Extending Motionary

Motionary is designed to be extensible. You can add custom effects and triggers without modifying the core library.

## Custom Effects

### Basic Effect

The simplest effect defines keyframes:

```javascript
import { registerEffect } from 'motionary';

registerEffect('slideRight', {
  name: 'slideRight',
  keyframes: [
    { transform: 'translateX(-100%)', opacity: 0 },
    { transform: 'translateX(0)', opacity: 1 }
  ]
});

// Use it
import { animate } from 'motionary';

animate({
  target: '.element',
  effect: 'slideRight',
  timing: { duration: 400 }
});
```

### Parameterized Effect

Create effects that accept parameters:

```javascript
import { registerEffect } from 'motionary';

function slide(direction = 'up') {
  const directions = {
    up: { x: 0, y: 50 },
    down: { x: 0, y: -50 },
    left: { x: 50, y: 0 },
    right: { x: -50, y: 0 }
  };
  
  const { x, y } = directions[direction] || directions.up;
  
  return {
    name: `slide-${direction}`,
    keyframes: [
      { transform: `translate(${x}px, ${y}px)`, opacity: 0 },
      { transform: 'translate(0, 0)', opacity: 1 }
    ]
  };
}

// Register the factory
registerEffect('slide', slide);

// Use with parameters
animate({
  target: '.el',
  effect: slide('left'),
  timing: { duration: 300 }
});
```

### Effect with Setup Function

Some effects need DOM setup (like SVG stroke animations):

```javascript
registerEffect('drawPath', {
  name: 'drawPath',
  keyframes: [
    { strokeDashoffset: '100%' },
    { strokeDashoffset: '0%' }
  ],
  setup(element) {
    // Calculate path length
    if (element.getTotalLength) {
      const length = element.getTotalLength();
      element.style.strokeDasharray = length;
      element.style.strokeDashoffset = length;
    }
  }
});
```

## Custom Triggers

### Basic Trigger

Triggers need a `setup` function that returns cleanup:

```javascript
import { registerTrigger } from 'motionary';

registerTrigger('doubleTap', {
  name: 'doubleTap',
  
  setup(targets, playAnimation, options) {
    const { delay = 300 } = options;
    let lastTap = 0;
    
    targets.forEach(element => {
      element.addEventListener('click', (e) => {
        const now = Date.now();
        if (now - lastTap < delay) {
          playAnimation(element);
        }
        lastTap = now;
      });
    });
    
    // Cleanup function
    return () => {
      targets.forEach(element => {
        element.removeEventListener('click');
      });
    };
  }
});

// Use it
animate({
  target: '.button',
  effect: scaleIn,
  trigger: {
    type: 'doubleTap',
    delay: 300
  }
});
```

### Advanced Trigger with Options

```javascript
registerTrigger('visibility', {
  name: 'visibility',
  
  setup(targets, playAnimation, options = {}) {
    const {
      threshold = 0.5,     // Percentage visible
      once = true,         // Only trigger once
      observeChildren = false  // Observe child elements
    } = options;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          playAnimation(entry.target);
          
          if (once) {
            observer.unobserve(entry.target);
          }
        }
      });
    }, { threshold: [threshold] });
    
    // Observe targets
    targets.forEach(target => {
      if (observeChildren) {
        target.querySelectorAll('*').forEach(child => {
          observer.observe(child);
        });
      } else {
        observer.observe(target);
      }
    });
    
    // Cleanup
    return () => {
      observer.disconnect();
    };
  }
});
```

### Video Event Trigger

```javascript
registerTrigger('videoEvent', {
  name: 'videoEvent',
  
  setup(targets, playAnimation, options = {}) {
    const { event = 'play' } = options; // 'play', 'pause', 'ended', etc.
    
    targets.forEach(video => {
      video.addEventListener(event, () => {
        playAnimation(video);
      });
    });
    
    return () => {
      targets.forEach(video => {
        video.removeEventListener(event);
      });
    };
  }
});

// Usage
animate({
  target: '#myVideo',
  effect: fadeIn,
  trigger: {
    type: 'videoEvent',
    event: 'play'
  }
});
```

## Custom Composition

You can create custom composition patterns:

```javascript
import { AnimationController } from 'motionary';

export function randomize(animations, options = {}) {
  const { maxDelay = 500 } = options;
  
  // Add random delays to each animation
  const delayed = animations.map(config => ({
    ...config,
    timing: {
      ...config.timing,
      delay: Math.random() * maxDelay
    }
  }));
  
  return {
    play() {
      delayed.forEach(config => {
        const anim = new AnimationController(
          config.target,
          config.effect,
          config
        );
        anim.create();
        anim.play();
      });
      return this;
    }
  };
}
```

## Best Practices

### 1. Name Your Effects

Always include a `name` property for debugging:

```javascript
// Good
registerEffect('myEffect', {
  name: 'myEffect',
  keyframes: [...]
});
```

### 2. Return Cleanup Functions

Always clean up resources in triggers:

```javascript
setup(targets, playAnimation, options) {
  // Add listeners
  targets.forEach(el => el.addEventListener('click', handler));
  
  // Return cleanup
  return () => {
    targets.forEach(el => el.removeEventListener('click', handler));
  };
}
```

### 3. Validate Options

Check for required options:

```javascript
setup(targets, playAnimation, options = {}) {
  if (!options.selector) {
    throw new Error('Custom trigger requires selector option');
  }
  // ...
}
```

### 4. Document Your Extensions

Add JSDoc comments:

```javascript
/**
 * Slide effect from specified direction
 * @param {'up'|'down'|'left'|'right'} direction - Slide direction
 * @returns {Object} Effect definition
 */
function slide(direction = 'up') {
  // ...
}
```

## Publishing Extensions

Package your extensions as a separate module:

```javascript
// motionary-effects-custom/src/index.js
export { slide } from './slide.js';
export { bounce } from './bounce.js';
export { videoTrigger } from './video-trigger.js';
```

Users can then import:

```javascript
import { slide } from 'motionary-effects-custom';
import { animate } from 'motionary';

animate({
  target: '.el',
  effect: slide('up')
});
```
