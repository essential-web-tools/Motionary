# Triggers Reference

Triggers define **when** an animation plays. They are independent of effects and can be composed with any effect.

## Load Trigger

### `load`
Triggers when the page finishes loading.

```javascript
import { animate } from 'motionary';
import { fadeIn } from 'motionary/effects/opacity';

animate({
  target: '.hero',
  effect: fadeIn,
  trigger: {
    type: 'load',
    delay: 100  // Optional delay in ms
  }
});
```

Options:
- `delay`: Delay before triggering (default: 0)

### `domReady`
Triggers when DOM is ready (before images load).

## Hover Trigger

### `hover`
Triggers on mouse enter.

```javascript
animate({
  target: '.button',
  effect: scale({ from: 1, to: 1.05 }),
  trigger: {
    type: 'hover',
    once: false,    // Only trigger once per element
    reverse: true,  // Reverse on leave
    delay: 0        // Delay before playing
  }
});
```

Options:
- `once`: Only trigger once per element
- `reverse`: Reverse animation on leave
- `delay`: Delay before playing

### `pointerHover`
Pointer-aware hover (works with touch and pen).

## Click Trigger

### `click`
Triggers on click/tap.

```javascript
animate({
  target: '.card',
  effect: flip({ axis: 'y' }),
  trigger: {
    type: 'click',
    once: false,    // Only trigger once
    toggle: false,  // Toggle between play/cancel
    delay: 0        // Delay before playing
  }
});
```

Options:
- `once`: Only trigger once per element
- `toggle`: Toggle between play and cancel
- `delay`: Delay before playing

### `tap`
Alias for click (touch-optimized).

## Focus Trigger

### `focus`
Triggers on focus event.

```javascript
animate({
  target: 'input',
  effect: scale({ from: 1, to: 1.02 }),
  trigger: {
    type: 'focus',
    once: false,
    blur: false,   // Also animate on blur
    delay: 0
  }
});
```

Options:
- `once`: Only trigger once per element
- `blur`: Also animate on blur
- `delay`: Delay before playing

### `blur`
Triggers on blur event only.

## Intersection Trigger

### `intersection`
Triggers when element enters viewport using IntersectionObserver.

```javascript
animate({
  target: '.card',
  effect: slideUp,
  trigger: {
    type: 'intersection',
    threshold: 0.2,      // Percentage visible to trigger
    root: null,          // Root element (null = viewport)
    rootMargin: '0px',   // Margin around root
    once: true,          // Only trigger once
    replay: false,       // Replay on re-entry
    enter: true,         // Trigger on enter
    leave: false         // Trigger on leave
  }
});
```

Options:
- `threshold`: Visibility percentage (0-1 or array)
- `root`: Root element for intersection
- `rootMargin`: Margin around root
- `once`: Only trigger once per element
- `replay`: Replay on re-entry
- `enter`: Trigger on enter
- `leave`: Trigger on leave

### `scroll`
Alias for intersection with scroll-optimized defaults.

### `inView`
Triggers when element is fully visible (threshold: 1.0).

## Resize Trigger

### `resize`
Triggers on window resize.

```javascript
animate({
  target: '.element',
  effect: pulse,
  trigger: {
    type: 'resize',
    once: false,     // Only trigger once
    delay: 100,      // Debounce delay
    target: 'window' // 'window' or element index
  }
});
```

Options:
- `once`: Only trigger once
- `delay`: Debounce delay
- `target`: 'window' or element index

## Keyboard Trigger

### `keyboard`
Triggers on keyboard events.

```javascript
animate({
  target: '.modal',
  effect: fadeOut,
  trigger: {
    type: 'keyboard',
    key: 'Escape',    // Specific key (null = any)
    event: 'keydown', // 'keydown', 'keyup', 'keypress'
    once: false,      // Only trigger once
    targetElement: null // Element to attach listener
  }
});
```

Options:
- `key`: Specific key to listen for
- `event`: Event type ('keydown', 'keyup', 'keypress')
- `once`: Only trigger once
- `targetElement`: Element to attach listener

### `keyPress`
Alias for keyboard with 'keydown' event.

## Manual Trigger

### `manual`
No automatic trigger - controlled programmatically.

```javascript
const animation = animate({
  target: '.element',
  effect: fadeIn,
  trigger: 'manual'  // Default, can be omitted
});

// Control manually
animation.play();
animation.pause();
animation.cancel();
```

## Creating Custom Triggers

```javascript
import { registerTrigger } from 'motionary';

registerTrigger('myTrigger', {
  name: 'myTrigger',
  
  setup(targets, playAnimation, options) {
    // Setup logic here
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
