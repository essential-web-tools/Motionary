# Composition Reference

Composition functions allow you to combine multiple animations into coordinated sequences.

## Timeline (NEW)

Create declarative animation timelines with a fluent, chainable API.

```javascript
import { timeline } from 'motionary/composition';
import { fadeIn } from 'motionary/effects/opacity/fadeIn';
import { slideUp } from 'motionary/effects/transform/slideUp';
import { scaleIn } from 'motionary/effects/transform/scaleIn';

// Basic timeline
timeline()
  .to('.box', { 
    effect: fadeIn, 
    timing: { duration: 500 } 
  })
  .wait(200)
  .to('.text', { 
    effect: slideUp, 
    timing: { duration: 300 } 
  })
  .play();
```

### Methods

- `to(target, config)` - Animate element TO its final state
- `from(target, config)` - Animate element FROM its initial state (reverse)
- `wait(duration)` - Add a delay in the timeline
- `label(name)` - Add a label marker for seeking
- `at(name)` - Set current position to a label (subsequent animations align here)
- `parallel(callback)` - Run multiple animations in parallel at current position
- `play()` - Play the entire timeline
- `pause()` - Pause the timeline
- `resume()` - Resume a paused timeline
- `cancel()` - Cancel all animations and reset
- `finish()` - Finish all animations immediately
- `destroy()` - Destroy all animations and cleanup
- `seek(time)` - Seek to a specific time in ms
- `getTotalDuration()` - Get total timeline duration in ms

### Properties

- `isPlaying` - Boolean, true if timeline is currently playing
- `isPaused` - Boolean, true if timeline is paused
- `getCurrentTime()` - Current playback position in ms

### Advanced Examples

#### Using Labels for Complex Timing

```javascript
timeline({ defaultDuration: 400 })
  .label('start')
  .to('.title', { effect: fadeIn })
  .to('.subtitle', { effect: slideUp })
  .at('start')  // Go back to 'start' label
  .to('.image', { effect: scaleIn })  // Runs parallel to title
  .wait(200)
  .to('.button', { effect: fadeIn })
  .play();
```

#### Parallel Sections

```javascript
timeline()
  .to('.header', { effect: fadeIn, timing: { duration: 300 } })
  .parallel(t => {
    t.to('.icon', { effect: scaleIn, timing: { duration: 200 } });
    t.to('.label', { effect: fade({ from: 0, to: 1 }), timing: { duration: 200 } });
  })
  .to('.content', { effect: slideUp, timing: { duration: 400 } })
  .play();
```

#### From Animations

```javascript
// Animate FROM a scaled state (starts scaled up, animates to normal)
timeline()
  .from('.popup', { 
    effect: scale({ from: 1.5, to: 1 }), 
    timing: { duration: 300, easing: 'ease-out' } 
  })
  .play();
```

#### Playback Control

```javascript
const tl = timeline()
  .to('.box', { effect: fadeIn, timing: { duration: 500 } })
  .to('.text', { effect: slideUp, timing: { duration: 300 } });

// Start playback
tl.play();

// Pause after 500ms
setTimeout(() => tl.pause(), 500);

// Resume after 1 second
setTimeout(() => tl.resume(), 1500);

// Seek to specific time
tl.seek(800);  // Jump to 800ms mark

// Get info
console.log('Total duration:', tl.getTotalDuration());
console.log('Current time:', tl.getCurrentTime());
console.log('Is playing:', tl.isPlaying);
```

#### Cleanup

```javascript
const tl = timeline()
  .to('.element', { effect: fadeIn });

// When component unmounts or route changes
tl.destroy();  // Cleans up all animations and resources
```

### Timeline Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `defaultDuration` | number | 1000 | Default duration for animations in ms |
| `defaultEasing` | string | 'ease' | Default easing function |

---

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

---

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

---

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

---

## Chain

Create an interactive sequence where you control progression.

```javascript
import { chain } from 'motionary/composition';

const ch = chain([
  { target: '.step1', effect: fadeIn },
  { target: '.step2', effect: slideUp },
  { target: '.step3', effect: scaleIn }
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

---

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

---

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

Or use timeline for more declarative control:

```javascript
import { timeline } from 'motionary/composition';

timeline()
  .parallel(t => {
    t.to('.title', { effect: fadeIn });
    t.to('.image', { effect: scaleIn });
  })
  .to('.content', { effect: slideUp })
  .play();
```
