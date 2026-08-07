# Motionary

![Motionary Logo](assets/motionary.gif)

> A lightweight, modular animation library for the modern web.

Lightweight, modular, tree-shakeable JavaScript animations powered by the Web Animations API.

## Features

- **Web Animations API Built-in**: Leverages native browser `Element.animate()` for optimal performance
- **Modular Architecture**: Import only what you need – full tree-shaking support
- **Decoupled Effects & Triggers**: Compose any effect with any trigger
- **Zero Dependencies**: Pure JavaScript, no framework required
- **Accessibility First**: Respects `prefers-reduced-motion` automatically
- **Clean Lifecycle API**: play(), pause(), resume(), reverse(), cancel(), destroy()
- **Composition Patterns**: sequence, parallel, stagger, chain, group, timeline
- **Extensible**: Register custom effects and triggers easily
- **Timeline Sequencing**: GSAP-like declarative timeline with `.to()`, `.from()`, `.wait()`, `.label()`, `.at()`

## Installation

### npm

```bash
npm install motionary
```

### CDN (100% Frontend - No Build Required)

Motionary can be used directly in the browser via CDN with zero build steps. Perfect for quick prototypes, static sites, or when you want to avoid npm entirely.

#### Using jsDelivr GitHub (Recommended)

```html
<!-- Full library as ES Module -->
<script type="module">
  import { animate } from 'https://cdn.jsdelivr.net/gh/essential-web-tools/Motionary/dist/motionary.esm.js';
  import { fadeIn } from 'https://cdn.jsdelivr.net/gh/essential-web-tools/Motionary/src/effects/opacity/index.js';
  
  animate({
    target: '.hero',
    effect: fadeIn,
    timing: { duration: 600, easing: 'ease-out' }
  });
</script>
```

```html
<!-- Minified IIFE build for traditional script tag -->
<script src="https://cdn.jsdelivr.net/gh/essential-web-tools/Motionary/dist/motionary.min.iife.js"></script>
<script>
  // Library available as global Motionary object
  const { animate } = Motionary;
  
  animate({
    target: '.card',
    effect: Motionary.fadeIn,
    timing: { duration: 500 }
  });
</script>
```

#### Using jsDelivr GitHub

```html
<script type="module">
  import { animate } from 'https://cdn.jsdelivr.net/gh/essential-web-tools/Motionary/dist/motionary.esm.js';
  import { slideIn } from 'https://cdn.jsdelivr.net/gh/essential-web-tools/Motionary/src/effects/transform/index.js';
  
  animate({
    target: '.box',
    effect: slideIn({ y: 40 }),
    timing: { duration: 400 }
  });
</script>
```

#### CDN Usage Tips

- **For production**: Use the minified IIFE build (`motionary.min.iife.js`) for smallest size
- **For development**: Use ES modules for better debugging experience
- **Version pinning**: Lock to a specific release using GitHub CDN: `https://cdn.jsdelivr.net/gh/essential-web-tools/Motionary@1.0.0/dist/...`
- **Individual imports**: Import only needed effects to reduce bandwidth:
  ```html
  <script type="module">
    import { animate } from 'https://cdn.jsdelivr.net/gh/essential-web-tools/Motionary/dist/motionary.esm.js';
    import { fadeIn } from 'https://cdn.jsdelivr.net/gh/essential-web-tools/Motionary/src/effects/opacity/index.js';
    // Only fadeIn is loaded, not the entire effects catalog
  </script>
  ```

### Direct Download

Download the [latest release](https://github.com/motionary/motionary/releases) and include locally:

```html
<script src="./motionary.min.iife.js"></script>
```

## Quick Start

### Basic Fade Animation

```javascript
import { animate } from 'motionary';
import { fadeIn } from 'motionary/effects/opacity';

animate({
  target: '.hero',
  effect: fadeIn,
  timing: {
    duration: 600,
    easing: 'ease-out'
  }
});
```

### Scroll-Reveal Animation

```javascript
import { animate } from 'motionary';
import { slideUp } from 'motionary/effects/transform';

animate({
  target: '.card',
  effect: slideUp,
  trigger: {
    type: 'intersection',
    threshold: 0.2,
    once: true
  },
  timing: {
    duration: 500,
    easing: 'ease-out'
  }
});
```

### Hover Animation

```javascript
import { animate } from 'motionary';
import { scale } from 'motionary/effects/transform';

animate({
  target: '.button',
  effect: scale({ from: 1, to: 1.05 }),
  trigger: 'hover'
});
```

## Modular Imports (Tree-Shaking)

For optimal bundle size, import only what you need:

```javascript
// Core
import { animate, registerEffect, registerTrigger } from 'motionary';

// Individual effects
import { fadeIn } from 'motionary/effects/opacity';
import { slideUp } from 'motionary/effects/transform';
import { blurIn } from 'motionary/effects/filters';

// Composition
import { sequence, parallel, stagger } from 'motionary/composition';

// Triggers
import { intersection } from 'motionary/triggers/intersection';
import { hover } from 'motionary/triggers/hover';
```

## API Reference

### `animate(options)`

Main animation function.

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `target` | string\|Element\|NodeList\|Array | required | Target element(s) |
| `effect` | Object\|string | required | Effect definition or name |
| `trigger` | string\|Object | `'manual'` | Trigger configuration |
| `timing` | Object | `{}` | Timing options |
| `autoStart` | boolean | `true` | Auto-start animation |
| `respectReducedMotion` | boolean | `true` | Respect reduced motion |

### Timing Options

```javascript
timing: {
  duration: 1000,      // Animation duration in ms
  delay: 0,            // Delay before starting
  easing: 'ease',      // Easing function
  iterations: 1,       // Number of iterations
  direction: 'normal', // 'normal', 'reverse', 'alternate', 'alternate-reverse'
  fill: 'both',        // 'none', 'forwards', 'backwards', 'both'
  endDelay: 0          // Delay after animation ends
}
```

### Animation Controller Methods

```javascript
const animation = animate({ ... });

animation.play();      // Play the animation
animation.pause();     // Pause
animation.resume();    // Resume (alias for play when paused)
animation.reverse();   // Reverse direction
animation.restart();   // Restart from beginning
animation.finish();    // Finish immediately
animation.cancel();    // Cancel and reset
animation.destroy();   // Destroy and cleanup

animation.on('play', callback);     // Listen to events
animation.on('pause', callback);
animation.on('finish', callback);
animation.on('cancel', callback);

animation.finished();  // Promise that resolves on finish
```

## Composition

### Sequence

Run animations one after another:

```javascript
import { sequence } from 'motionary/composition';
import { fadeIn } from 'motionary/effects/opacity';
import { slideUp } from 'motionary/effects/transform';

sequence([
  { target: '.title', effect: fadeIn },
  { target: '.subtitle', effect: slideUp },
  { target: '.button', effect: fadeIn }
]).play();
```

### Parallel

Run animations simultaneously:

```javascript
import { parallel } from 'motionary/composition';

parallel([
  { target: '.title', effect: fadeIn },
  { target: '.image', effect: scaleIn }
]).play();
```

### Stagger

Apply animations with incremental delays:

```javascript
import { stagger } from 'motionary/composition';
import { fadeIn } from 'motionary/effects/opacity';

stagger({
  target: '.card',
  effect: fadeIn,
  delay: 80,           // Delay between each element
  from: 'start',       // 'start', 'end', 'center', 'random'
  timing: {
    duration: 400
  }
}).play();
```

## Effects

### Opacity
- `fadeIn`, `fadeOut`, `fade({ from, to })`

### Transform
- `slide({ x, y, z, invert })`, `slideIn({ x, y })`, `slideOut({ x, y })`
- `scale({ from, to })`, `scaleIn`, `scaleOut`
- `rotate({ degrees, axis })`, `rotateIn`, `rotateOut`
- `flip({ axis })`

### Motion
- `bounce`, `elastic`, `pulse`, `shake`, `wiggle`, `swing`, `float`

### Timeline (NEW)

Create declarative animation timelines with a fluent API:

```javascript
import { timeline } from 'motionary/composition';
import { fadeIn, slideUp, scaleIn } from 'motionary/effects';

timeline({ defaultDuration: 500 })
  .to('.box', { effect: fadeIn })
  .wait(200)
  .to('.text', { effect: slideUp })
  .from('.image', { effect: scaleIn })  // Animate FROM scaled state
  .label('hero')
  .to('.button', { effect: fadeIn })
  .at('hero')  // Go back to 'hero' label for parallel animation
  .to('.icon', { effect: scaleIn })
  .parallel(t => {
    t.to('.title', { effect: fadeIn });
    t.to('.subtitle', { effect: slideUp });
  })
  .play();

// Playback control
const tl = timeline()
  .to('.element', { effect: fadeIn, timing: { duration: 600 } })
  .to('.content', { effect: slideUp });

tl.play();
tl.pause();
tl.resume();
tl.seek(500);  // Jump to 500ms
tl.destroy();  // Cleanup

// Properties
tl.isPlaying;      // true/false
tl.isPaused;       // true/false  
tl.getCurrentTime();   // Current position in ms
tl.getTotalDuration(); // Total duration in ms
```


### Parallel

Run animations simultaneously:

```javascript
import { parallel } from 'motionary/composition';

parallel([
  { target: '.title', effect: fadeIn },
  { target: '.image', effect: scaleIn }
]).play();
```

### Stagger

Apply animations with incremental delays:

```javascript
import { stagger } from 'motionary/composition';
import { fadeIn } from 'motionary/effects/opacity';

stagger({
  target: '.card',
  effect: fadeIn,
  delay: 80,           // Delay between each element
  from: 'start',       // 'start', 'end', 'center', 'random'
  timing: {
    duration: 400
  }
}).play();
```

## Effects

### Opacity
- `fadeIn`, `fadeOut`, `fade({ from, to })`

### Transform
- `slide({ x, y, z, invert })`, `slideIn({ x, y })`, `slideOut({ x, y })`
- `scale({ from, to })`, `scaleIn`, `scaleOut`
- `rotate({ degrees, axis })`, `rotateIn`, `rotateOut`
- `flip({ axis })`

### Motion
- `bounce`, `elastic`, `pulse`, `shake`, `wiggle`, `swing`, `float`

### Filters
- `blur({ from, to })`, `blurIn`, `blurOut`
- `brightness({ from, to })`, `contrast({ from, to })`
- `grayscale({ from, to })`, `saturate({ from, to })`

### Text
- `textFade`, `textSlide`, `textBlur`, `textScale`, `textReveal`
- `wordReveal({ delay })`, `characterReveal({ delay })`, `lineReveal({ delay })`

### Background
- `backgroundFade({ from, to })`, `backgroundShift({ fromX, fromY, toX, toY })`
- `gradientShift({ from, to })`, `gradientFlow({ angle })`, `backgroundZoom`

### Images
- `imageReveal`, `imageZoom({ from, to })`, `imagePan({ direction })`
- `imageKenBurns({ direction })`, `imageBlur`, `imageParallax({ intensity })`

### SVG
- `strokeReveal({ duration })`, `draw`, `svgFade`, `svgScale`, `svgRotate`
- `morph({ from, to })`

### Loading
- `spinner`, `dots`, `loadingPulse`, `skeleton`, `shimmer`, `progress({ from, to })`

## Triggers

| Trigger | Description | Options |
|---------|-------------|---------|
| `load` | Page load | `delay` |
| `hover` | Mouse enter | `once`, `reverse`, `delay` |
| `click` | Click/tap | `once`, `toggle`, `delay` |
| `focus` | Focus event | `once`, `blur`, `delay` |
| `intersection` | Viewport entry | `threshold`, `root`, `rootMargin`, `once`, `replay` |
| `resize` | Window resize | `once`, `delay`, `target` |
| `keyboard` | Key press | `key`, `event`, `once`, `targetElement` |
| `manual` | Programmatic control | — |

## Custom Effects

```javascript
import { registerEffect } from 'motionary';

registerEffect('myEffect', {
  name: 'myEffect',
  keyframes: [
    { opacity: 0, transform: 'translateY(50px)' },
    { opacity: 1, transform: 'translateY(0)' }
  ]
});

// Use it
animate({
  target: '.element',
  effect: 'myEffect'
});
```

## Custom Triggers

```javascript
import { registerTrigger } from 'motionary';

registerTrigger('myTrigger', {
  name: 'myTrigger',
  
  setup(targets, playAnimation, options) {
    targets.forEach(element => {
      element.addEventListener('customEvent', () => {
        playAnimation(element);
      });
    });
    
    // Return cleanup function
    return () => {
      targets.forEach(element => {
        element.removeEventListener('customEvent');
      });
    };
  }
});
```

## Accessibility

Motionary respects the user's motion preferences:

```javascript
// Automatically respects prefers-reduced-motion
animate({
  target: '.element',
  effect: fadeIn,
  respectReducedMotion: true  // default
});

// Set global policy
import { setReducedMotionPolicy } from 'motionary';
setReducedMotionPolicy('reduce'); // 'disable', 'reduce', 'simplify'
```

When reduced motion is preferred:
- Animations longer than 300ms are shortened
- Complex cubic-bezier easings are simplified to `ease`

## Browser Support

Motionary requires [Web Animations API](https://caniuse.com/web-animation) support:

- Chrome 36+
- Firefox 63+
- Safari 9.1+
- Edge 79+
- Opera 23+

For browsers without WAAPI support, consider using a polyfill or graceful degradation.

## Performance

Motionary is designed for performance:

- Uses native WAAPI (GPU-accelerated)
- Prefers `transform`, `opacity`, `filter` properties
- Shared IntersectionObserver instances
- Proper cleanup of listeners and observers
- No permanent RAF loops
- Tree-shakeable modules

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines.

## License

MIT © Motionary Contributors
