# Motionary Architecture

## Overview

Motionary is built on a modular architecture that separates concerns into distinct layers:

```
┌─────────────────────────────────────────┐
│           Application Layer             │
│         (Your Code / Components)        │
└─────────────────────────────────────────┘
                   │
┌─────────────────────────────────────────┐
│          Composition Layer              │
│   (sequence, parallel, stagger, etc.)   │
└─────────────────────────────────────────┘
                   │
┌─────────────────────────────────────────┐
│           Core Layer                    │
│  (AnimationController, TargetResolver)  │
└─────────────────────────────────────────┘
                   │
┌─────────────────────────────────────────┐
│      Effects & Triggers Layer           │
│    (Independent, composable modules)    │
└─────────────────────────────────────────┘
                   │
┌─────────────────────────────────────────┐
│        Web Animations API               │
│     (Element.animate, Animation)        │
└─────────────────────────────────────────┘
```

## Core Principles

### 1. Decoupled Effects and Triggers

Effects define **what** happens visually. Triggers define **when** it happens.

```javascript
// Effect: What
const fadeIn = { keyframes: [{ opacity: 0 }, { opacity: 1 }] };

// Trigger: When
const scrollTrigger = { /* IntersectionObserver setup */ };

// Composed together
animate({ target: '.card', effect: fadeIn, trigger: 'scroll' });
```

### 2. Small Core

The core module contains only essential functionality:
- `AnimationController` - Wraps WAAPI animations
- `TargetResolver` - Resolves various target types to Elements
- `Lifecycle` - Event management for animation lifecycle
- `Registry` - Extension points for custom effects/triggers

### 3. Tree-Shaking by Design

Every effect, trigger, and composition function is a separate export:

```javascript
// Import only what you need
import { fadeIn } from 'motionary/effects/opacity';
import { slideUp } from 'motionary/effects/transform';
import { intersection } from 'motionary/triggers/intersection';
```

### 4. Web Animations API First

Motionary uses native `Element.animate()` as the primary animation engine:
- GPU-accelerated when possible
- Native timing functions
- Built-in playback controls
- Promise-based completion

### 5. Cleanup and Memory Safety

Every resource-creating operation provides cleanup:
- Event listeners are removed
- Observers are disconnected
- Animation references are cleared
- `destroy()` method on all controllers

## Module Structure

```
src/
├── core/
│   ├── AnimationController.js  # Main animation wrapper
│   ├── TargetResolver.js       # Target resolution logic
│   ├── Lifecycle.js            # Event emission
│   └── Registry.js             # Extension registry
│
├── effects/
│   ├── opacity/                # Fade effects
│   ├── transform/              # Slide, scale, rotate
│   ├── filters/                # Blur, brightness, etc.
│   ├── motion/                 # Bounce, elastic, shake
│   ├── text/                   # Text-specific effects
│   ├── backgrounds/            # Background animations
│   ├── images/                 # Image effects
│   ├── svg/                    # SVG animations
│   └── loading/                # Loading indicators
│
├── triggers/
│   ├── load.js                 # Page load trigger
│   ├── hover.js                # Mouse enter/leave
│   ├── click.js                # Click/tap trigger
│   ├── focus.js                # Focus/blur events
│   ├── intersection.js         # Viewport entry (IntersectionObserver)
│   ├── resize.js               # Window resize
│   ├── keyboard.js             # Keyboard events
│   └── manual.js               # Programmatic control
│
├── composition/
│   ├── sequence.js             # Sequential animations
│   ├── parallel.js             # Simultaneous animations
│   ├── stagger.js              # Delayed animations
│   ├── chain.js                # Chained progression
│   └── group.js                # Collective control
│
├── components/                 # Higher-level presets (future)
├── easings/                    # Custom easing functions (future)
└── index.js                    # Main entry point
```

## Data Flow

1. **User calls `animate()`** with options
2. **TargetResolver** converts target to Element array
3. **AnimationController** creates WAAPI animations
4. **Trigger** sets up event listeners/observers
5. **Trigger fires** → animation plays
6. **Cleanup** removes listeners when destroyed

## Extension Points

### Custom Effects

```javascript
registerEffect('myEffect', {
  name: 'myEffect',
  keyframes: [{ /* ... */ }]
});
```

### Custom Triggers

```javascript
registerTrigger('myTrigger', {
  name: 'myTrigger',
  setup(targets, playAnimation, options) {
    // Setup logic
    return () => { /* cleanup */ };
  }
});
```

## Performance Considerations

- Shared IntersectionObserver instances where possible
- Debounced resize handlers
- WeakSet/WeakMap for element tracking
- No permanent RAF loops
- Prefer `transform`, `opacity`, `filter` properties
