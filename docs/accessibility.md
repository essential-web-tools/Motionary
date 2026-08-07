# Accessibility

Motionary is designed with accessibility in mind. Animations should enhance the user experience, not create barriers.

## Reduced Motion Support

Motionary automatically respects the `prefers-reduced-motion` media query:

```javascript
import { animate } from 'motionary';
import { fadeIn } from 'motionary/effects/opacity';

// This animation will be simplified if user prefers reduced motion
animate({
  target: '.hero',
  effect: fadeIn,
  timing: { duration: 1000 },
  respectReducedMotion: true  // default
});
```

### How It Works

When a user has enabled reduced motion in their system settings:

1. **Duration Reduction**: Animations longer than 300ms are shortened to 300ms
2. **Easing Simplification**: Complex cubic-bezier easings are replaced with `ease`
3. **Transform Preservation**: Transform-based animations remain (they don't cause motion sickness)

### User Settings

Users can enable reduced motion in their operating system:

- **macOS**: System Preferences → Accessibility → Display → Reduce Motion
- **Windows**: Settings → Ease of Access → Show Animation in Windows
- **iOS**: Settings → Accessibility → Motion → Reduce Motion
- **Android**: Settings → Accessibility → Remove Animations

## Setting a Global Policy

You can set a global reduced motion policy:

```javascript
import { setReducedMotionPolicy } from 'motionary';

// Options: 'disable', 'reduce', 'simplify'
setReducedMotionPolicy('reduce');
```

### Policy Options

| Policy | Behavior |
|--------|----------|
| `'disable'` | All animations are disabled |
| `'reduce'` | Animations are simplified (default) |
| `'simplify'` | Complex effects replaced with opacity fades |

## Disabling for Specific Animations

You can opt out of reduced motion handling for specific animations:

```javascript
animate({
  target: '.critical-feedback',
  effect: shake,
  respectReducedMotion: false  // Always play full animation
});
```

**Note**: Only disable reduced motion for essential feedback that communicates important state changes.

## Best Practices

### 1. Don't Rely Solely on Animation

Ensure information is conveyed through multiple means:

```javascript
// Bad: Only visual feedback
animate({ target: '.button', effect: pulse });

// Good: Visual + text feedback
button.textContent = 'Saved!';
animate({ target: '.button', effect: pulse });
```

### 2. Provide Skip Controls

For long sequences, provide a way to skip:

```javascript
const introSequence = sequence([/* ... */]);

skipButton.addEventListener('click', () => {
  introSequence.finish();
});
```

### 3. Avoid Autoplay

Don't start animations without user interaction unless essential:

```javascript
// Avoid: Autoplay on load
animate({ target: '.banner', effect: slideIn, trigger: 'load' });

// Prefer: Trigger on interaction
animate({ target: '.banner', effect: slideIn, trigger: 'click' });
```

### 4. Respect Pause

Provide pause controls for ongoing animations:

```javascript
const floatingAnimation = animate({
  target: '.cloud',
  effect: float,
  timing: { iterations: Infinity }
});

pauseButton.addEventListener('click', () => {
  floatingAnimation.pause();
});
```

### 5. Use Appropriate Timing

- Keep animations under 300ms when possible
- Use easing functions that feel natural
- Avoid jarring transitions

## Testing

Test your animations with reduced motion enabled:

### Chrome DevTools

1. Open DevTools (F12)
2. Press Ctrl+Shift+P (Cmd+Shift+P on Mac)
3. Type "reduced motion"
4. Select "Emulate CSS prefers-reduced-motion: reduce"

### Manual Testing

1. Enable reduced motion in your OS
2. Visit your site
3. Verify animations are appropriately simplified

## Legal Requirements

Many jurisdictions require accessibility compliance:

- **WCAG 2.1**: Success Criterion 2.3.3 (Animation from Interactions)
- **Section 508**: US federal accessibility requirements
- **EN 301 549**: European accessibility standard

Motionary helps you meet these requirements by respecting user preferences by default.
