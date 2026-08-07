# Composition Reference

Composition functions allow you to combine multiple animations into coordinated sequences.

## Sequence

Run animations one after another in order.

```javascript
import { sequence } from 'motionary/composition';
import { fadeIn } from 'motionary/effects/opacity';
import { slideUp } from 'motionary/effects/transform';

const seq = sequence([
  { target: '.title', effect: fadeIn, timing: { duration: 400 } },
  { target: '.subtitle', effect: slideUp, timing: { duration: 400 } },
  { target: '.button', effect: fadeIn, timing: { duration: 400 } }
]);

seq.play();
```

### Methods

- `play()` - Start the sequence
- `pause()` - Pause current animation
- `resume()` - Resume current animation
- `cancel()` - Cancel and reset to start
- `finish()` - Finish all animations immediately
- `destroy()` - Destroy all animations

## Parallel

Run animations simultaneously.

```javascript
import { parallel } from 'motionary/composition';

const par = parallel([
  { target: '.title', effect: fadeIn },
  { target: '.image', effect: scaleIn },
  { target: '.caption', effect: fade({ from: 0, to: 1 }) }
]);

par.play();
```

### Methods

- `play()` - Play all animations
- `pause()` - Pause all animations
- `resume()` - Resume all animations
- `cancel()` - Cancel all animations
- `finish()` - Finish all animations
- `destroy()` - Destroy all animations
- `controllers` - Get array of controllers

## Stagger

Apply the same animation to multiple elements with incremental delays.

```javascript
import { stagger } from 'motionary/composition';
import { fadeIn } from 'motionary/effects/opacity';

const stag = stagger({
  target: '.card',        // Selector matching multiple elements
  effect: fadeIn,
  delay: 80,              // Delay between each element (ms)
  from: 'start',          // 'start', 'end', 'center', 'random'
  timing: {
    duration: 400,
    easing: 'ease-out'
  }
});

stag.play();
```

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `target` | string\|Element\|Array | required | Target elements |
| `effect` | Object | required | Effect to apply |
| `delay` | number | 100 | Delay between elements |
| `from` | string | 'start' | Direction: 'start', 'end', 'center', 'random' |
| `timing` | Object | {} | Timing options |

### `from` Values

- `'start'` - First element starts immediately
- `'end'` - Last element starts immediately
- `'center'` - Middle element(s) start immediately
- `'random'` - Random delays for each element

### Methods

- `play()` - Play all staggered animations
- `pause()` - Pause all animations
- `resume()` - Resume all animations
- `cancel()` - Cancel all animations
- `finish()` - Finish all animations
- `destroy()` - Destroy all animations
- `controllers` - Get array of controllers
- `length` - Number of elements

## Chain

Like sequence but with more control over progression.

```javascript
import { chain } from 'motionary/composition';

const ch = chain([
  { target: '.step1', effect: fadeIn },
  { target: '.step2', effect: fadeIn },
  { target: '.step3', effect: fadeIn }
]);

ch.play();

// Navigate through chain
ch.goTo(1);      // Go to second animation
ch.next();       // Go to next
```

### Methods

- `play()` - Start the chain
- `goTo(index)` - Jump to specific animation
- `next()` - Go to next animation
- `pause()` - Pause current
- `resume()` - Resume current
- `cancel()` - Cancel entire chain
- `finish()` - Finish entire chain
- `destroy()` - Destroy entire chain
- `isComplete` - Check if chain is complete
- `currentIndex` - Current animation index
- `length` - Total animations
- `controllers` - Get all controllers

## Group

Collective control over multiple animations.

```javascript
import { group } from 'motionary/composition';

const grp = group([
  { target: '.el1', effect: fadeIn },
  { target: '.el2', effect: scaleIn }
]);

// Add more animations later
grp.add(
  { target: '.el3', effect: slideUp }
);

grp.play();
```

### Methods

- `play()` - Play all animations
- `pause()` - Pause all animations
- `resume()` - Resume all animations
- `reverse()` - Reverse all animations
- `cancel()` - Cancel all animations
- `finish()` - Finish all animations
- `destroy()` - Destroy all animations
- `add(...items)` - Add more animations
- `remove(controller)` - Remove a controller
- `clear()` - Clear all animations
- `controllers` - Get all controllers
- `length` - Number of animations
- `isEmpty()` - Check if group is empty

## Combining Compositions

You can nest compositions:

```javascript
import { sequence, parallel, stagger } from 'motionary/composition';

sequence([
  // First, stagger in cards
  stagger({
    target: '.card',
    effect: fadeIn,
    delay: 50
  }),
  
  // Then, animate title and button in parallel
  parallel([
    { target: '.title', effect: slideUp },
    { target: '.button', effect: pulse }
  ])
]).play();
```
