# Effects Reference

Effects define **what** visual transformation occurs. They are independent of triggers and can be composed with any trigger type.

## Opacity Effects

### `fadeIn`
Fade element in from transparent to opaque.

```javascript
import { fadeIn } from 'motionary/effects/opacity';

animate({ target: '.el', effect: fadeIn });
```

### `fadeOut`
Fade element out from opaque to transparent.

```javascript
import { fadeOut } from 'motionary/effects/opacity';

animate({ target: '.el', effect: fadeOut });
```

### `fade({ from, to })`
Parameterized fade between any opacity values.

```javascript
import { fade } from 'motionary/effects/opacity';

animate({
  target: '.el',
  effect: fade({ from: 0.3, to: 1 })
});
```

## Transform Effects

### `slide({ x, y, z, invert })`
Slide animation with customizable direction.

```javascript
import { slide } from 'motionary/effects/transform';

// Slide up (invert: animate from position to origin)
animate({
  target: '.el',
  effect: slide({ x: 0, y: 40, invert: true })
});
```

### `slideIn({ x, y })`
Slide in from specified offset to origin.

```javascript
import { slideIn } from 'motionary/effects/transform';

animate({
  target: '.el',
  effect: slideIn({ x: 0, y: 50 })
});
```

### `slideOut({ x, y })`
Slide out from origin to specified offset.

```javascript
import { slideOut } from 'motionary/effects/transform';

animate({
  target: '.el',
  effect: slideOut({ x: 100, y: 0 })
});
```

### `scale({ from, to })`
Scale transformation.

```javascript
import { scale } from 'motionary/effects/transform';

animate({
  target: '.el',
  effect: scale({ from: 0.5, to: 1 })
});
```

### `scaleIn`, `scaleOut`
Preset scale animations.

```javascript
import { scaleIn, scaleOut } from 'motionary/effects/transform';

animate({ target: '.el', effect: scaleIn });
animate({ target: '.el', effect: scaleOut });
```

### `rotate({ degrees, axis })`
Rotation effect.

```javascript
import { rotate } from 'motionary/effects/transform';

animate({
  target: '.el',
  effect: rotate({ degrees: 360, axis: 'z' })
});
```

### `rotateIn`, `rotateOut`
Preset rotation animations.

### `flip({ axis })`
Flip animation on specified axis ('x' or 'y').

```javascript
import { flip } from 'motionary/effects/transform';

animate({
  target: '.el',
  effect: flip({ axis: 'y' })
});
```

## Motion Effects

### `bounce`
Bouncing animation.

```javascript
import { bounce } from 'motionary/effects/motion';

animate({ target: '.el', effect: bounce });
```

### `elastic`
Elastic spring animation.

### `pulse`
Pulsing scale animation.

### `shake`
Horizontal shake animation.

### `wiggle`
Rotational wiggle animation.

### `swing`
Swinging pendulum animation.

### `float`
Gentle floating animation.

## Filter Effects

### `blur({ from, to })`
Blur transition.

```javascript
import { blur } from 'motionary/effects/filters';

animate({
  target: '.el',
  effect: blur({ from: 10, to: 0 })
});
```

### `blurIn`, `blurOut`
Preset blur animations.

### `brightness({ from, to })`
Brightness filter animation.

### `contrast({ from, to })`
Contrast filter animation.

### `grayscale({ from, to })`
Grayscale filter animation.

### `saturate({ from, to })`
Saturation filter animation.

## Text Effects

### `textFade`, `textSlide`, `textBlur`, `textScale`
Text-specific variations of basic effects.

### `textReveal`
Clip-path based text reveal.

### `wordReveal({ delay })`
Word-by-word reveal (requires words wrapped in spans).

### `characterReveal({ delay })`
Character-by-character reveal.

### `lineReveal({ delay })`
Line-by-line reveal.

## Background Effects

### `backgroundFade({ from, to })`
Background color fade.

### `backgroundShift({ fromX, fromY, toX, toY })`
Background position shift.

### `gradientShift({ from, to })`
Gradient transition.

### `gradientFlow({ angle })`
Continuous gradient flow.

### `backgroundZoom`
Background zoom using transform.

## Image Effects

### `imageReveal`
Clip-path image reveal.

### `imageZoom({ from, to })`
Image zoom effect.

### `imagePan({ direction })`
Image pan effect ('left', 'right', 'up', 'down').

### `imageKenBurns({ direction })`
Combined zoom and pan effect.

### `imageBlur`
Blur-to-clear image effect.

### `imageParallax({ intensity })`
Parallax scrolling effect.

## SVG Effects

### `strokeReveal({ duration })`
SVG stroke drawing animation.

### `draw`
Alias for strokeReveal.

### `svgFade`, `svgScale`, `svgRotate`
SVG-specific transform effects.

### `morph({ from, to })`
Path morphing (requires matching point counts).

## Loading Effects

### `spinner`
Rotation spinner animation.

### `dots`
Loading dots animation.

### `loadingPulse`
Pulsing loading indicator.

### `skeleton`, `shimmer`
Skeleton loading shimmer effect.

### `progress({ from, to })`
Progress bar fill animation.
