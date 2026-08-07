# Performance

Motionary is designed for high performance. Here's how we achieve it and how you can get the best results.

## Built-in Optimizations

### Web Animations API

Motionary uses native `Element.animate()` which:
- Runs on the compositor thread (GPU-accelerated)
- Doesn't block the main thread
- Has optimized timing functions
- Provides smooth 60fps animations

### Property Selection

We prioritize animating these properties:
1. **transform** - GPU accelerated, no layout
2. **opacity** - GPU accelerated, no layout  
3. **filter** - GPU accelerated in modern browsers

Avoided properties that trigger layout:
- width, height
- top, left, right, bottom
- margin, padding
- font-size

### No Permanent RAF Loops

Unlike some animation libraries, Motionary:
- Does NOT run a continuous requestAnimationFrame loop
- Uses WAAPI's native timing engine
- Only creates RAF loops when absolutely necessary

### Shared Observers

IntersectionObserver instances are shared where possible:
```javascript
// Multiple elements use the same observer internally
animate({ target: '.card1', trigger: { type: 'intersection' } });
animate({ target: '.card2', trigger: { type: 'intersection' } });
// Both share one IntersectionObserver
```

### Proper Cleanup

All resources are cleaned up:
- Event listeners removed
- Observers disconnected
- Animation references cleared
- Memory leaks prevented

## Best Practices

### 1. Use Transform-Based Effects

```javascript
// Good: Uses transform
import { slideUp } from 'motionary/effects/transform';

// Avoid: Custom effects that animate layout properties
registerEffect('badEffect', {
  keyframes: [
    { height: '0px' },  // Triggers layout!
    { height: '100px' }
  ]
});
```

### 2. Limit Concurrent Animations

```javascript
// Good: Stagger with reasonable delay
stagger({
  target: '.card',
  effect: fadeIn,
  delay: 50  // Not too fast
});

// Avoid: Too many simultaneous animations
stagger({
  target: '.item',
  effect: scaleIn,
  delay: 5  // Creates stuttering
});
```

### 3. Use Appropriate Durations

```javascript
// Micro-interactions: 100-200ms
animate({ target: '.button', effect: pulse, timing: { duration: 150 } });

// Standard UI: 200-400ms
animate({ target: '.card', effect: slideUp, timing: { duration: 300 } });

// Page transitions: 400-600ms
animate({ target: '.hero', effect: fadeIn, timing: { duration: 500 } });

// Avoid: Excessively long animations
animate({ target: '.el', timing: { duration: 2000 } });  // Feels sluggish
```

### 4. Leverage `once` for Scroll Triggers

```javascript
// Good: Only animate once on scroll
animate({
  target: '.card',
  effect: slideUp,
  trigger: {
    type: 'intersection',
    once: true  // Don't re-animate on every scroll
  }
});
```

### 5. Batch DOM Operations

```javascript
// Good: Create all animations, then play
const animations = elements.map(el => 
  animate({ target: el, effect: fadeIn, autoStart: false })
);
animations.forEach(a => a.play());

// Avoid: Creating and playing one at a time
elements.forEach(el => {
  animate({ target: el, effect: fadeIn });  // Causes multiple reflows
});
```

### 6. Use Composition for Complex Sequences

```javascript
// Good: Single composition handles timing
sequence([
  { target: '.title', effect: fadeIn },
  { target: '.subtitle', effect: slideUp }
]);

// Avoid: Manual setTimeout chains
animate({ target: '.title', effect: fadeIn });
setTimeout(() => {
  animate({ target: '.subtitle', effect: slideUp });
}, 500);
```

### 7. Clean Up Dynamic Content

```javascript
// When removing elements, destroy animations first
element.remove();
animation.destroy();  // Clean up listeners and observers
```

### 8. Tree-Shake Unused Code

```javascript
// Good: Import only what you need
import { animate } from 'motionary';
import { fadeIn } from 'motionary/effects/opacity';

// Avoid: Importing everything
import * as Motionary from 'motionary';
```

## Bundle Size

Current bundle sizes (minified):
- ESM: ~2.9 KB
- IIFE: ~3.4 KB
- Full (unminified): ~6.3 KB

Tree-shaking can reduce this significantly when importing individual modules.

## Memory Management

### WeakSet/WeakMap Usage

Motionary uses WeakSet and WeakMap for element tracking:
- Prevents memory leaks
- Allows garbage collection of removed elements
- No manual cleanup required for tracking

### Listener Cleanup

All triggers return cleanup functions:
```javascript
// Internal trigger setup pattern
setup(targets, playAnimation, options) {
  targets.forEach(el => {
    el.addEventListener('click', handler);
  });
  
  return () => {
    targets.forEach(el => {
      el.removeEventListener('click', handler);
    });
  };
}
```

## Profiling Tips

### Chrome DevTools Performance Tab

1. Record while triggering animations
2. Look for green bars (good) vs yellow/red (issues)
3. Check for layout thrashing warnings

### Chrome DevTools Layers Panel

1. Enable "Paint flashing" to see repaints
2. Green overlays indicate repaint areas
3. Minimize repaint area for better performance

### Lighthouse

Run Lighthouse audit:
1. Open DevTools → Lighthouse
2. Run performance audit
3. Check "Avoid large layout shifts" score
