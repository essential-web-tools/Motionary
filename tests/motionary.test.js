/**
 * @jest-environment jsdom
 */

import { animate } from '../src/index.js';
import { fadeIn, fadeOut } from '../src/effects/opacity/index.js';
import { sequence } from '../src/composition/sequence.js';
import { parallel } from '../src/composition/parallel.js';
import { stagger } from '../src/composition/stagger.js';
import { timeline } from '../src/composition/Timeline.js';

describe('Motionary Core', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div class="test-element">Test</div>';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('animate function', () => {
    test('should create animation with selector target', () => {
      const animation = animate({
        target: '.test-element',
        effect: fadeIn,
        timing: { duration: 100 }
      });

      expect(animation).toBeDefined();
      expect(typeof animation.play).toBe('function');
      expect(typeof animation.pause).toBe('function');
      expect(typeof animation.destroy).toBe('function');
    });

    test('should create animation with Element target', () => {
      const element = document.querySelector('.test-element');
      const animation = animate({
        target: element,
        effect: fadeIn,
        timing: { duration: 100 }
      });

      expect(animation).toBeDefined();
    });

    test('should create animation with multiple targets', () => {
      const element1 = document.createElement('div');
      const element2 = document.createElement('div');
      document.body.appendChild(element1);
      document.body.appendChild(element2);

      const animation = animate({
        target: [element1, element2],
        effect: fadeIn,
        timing: { duration: 100 }
      });

      expect(animation).toBeDefined();
    });

    test('should throw error for invalid target', () => {
      expect(() => {
        animate({
          target: null,
          effect: fadeIn
        });
      }).toThrow();
    });

    test('should throw error for missing effect', () => {
      expect(() => {
        animate({
          target: '.test-element'
        });
      }).toThrow();
    });
  });

  describe('Animation lifecycle', () => {
    test('should support play, pause, resume', () => {
      const animation = animate({
        target: '.test-element',
        effect: fadeIn,
        timing: { duration: 1000 }
      });

      expect(() => animation.play()).not.toThrow();
      expect(() => animation.pause()).not.toThrow();
      expect(() => animation.resume()).not.toThrow();
    });

    test('should support cancel', () => {
      const animation = animate({
        target: '.test-element',
        effect: fadeIn,
        timing: { duration: 1000 }
      });

      expect(() => animation.cancel()).not.toThrow();
    });

    test('should support finish', () => {
      const animation = animate({
        target: '.test-element',
        effect: fadeIn,
        timing: { duration: 1000 }
      });

      expect(() => animation.finish()).not.toThrow();
    });

    test('should support destroy', () => {
      const animation = animate({
        target: '.test-element',
        effect: fadeIn,
        timing: { duration: 1000 }
      });

      expect(() => animation.destroy()).not.toThrow();
    });
  });

  describe('Timing options', () => {
    test('should accept duration', () => {
      const animation = animate({
        target: '.test-element',
        effect: fadeIn,
        timing: { duration: 500 }
      });

      expect(animation).toBeDefined();
    });

    test('should accept delay', () => {
      const animation = animate({
        target: '.test-element',
        effect: fadeIn,
        timing: { duration: 100, delay: 200 }
      });

      expect(animation).toBeDefined();
    });

    test('should accept easing', () => {
      const animation = animate({
        target: '.test-element',
        effect: fadeIn,
        timing: { duration: 100, easing: 'ease-out' }
      });

      expect(animation).toBeDefined();
    });

    test('should accept iterations', () => {
      const animation = animate({
        target: '.test-element',
        effect: fadeIn,
        timing: { duration: 100, iterations: 2 }
      });

      expect(animation).toBeDefined();
    });
  });
});

describe('Effects', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div class="test-element">Test</div>';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('fadeIn effect should have keyframes', () => {
    expect(fadeIn).toBeDefined();
    expect(fadeIn.keyframes).toBeDefined();
    expect(Array.isArray(fadeIn.keyframes)).toBe(true);
  });

  test('fadeOut effect should have keyframes', () => {
    expect(fadeOut).toBeDefined();
    expect(fadeOut.keyframes).toBeDefined();
    expect(Array.isArray(fadeOut.keyframes)).toBe(true);
  });

  test('should animate with fadeIn effect', () => {
    const animation = animate({
      target: '.test-element',
      effect: fadeIn,
      timing: { duration: 100 }
    });

    expect(animation).toBeDefined();
  });

  test('should animate with fadeOut effect', () => {
    const animation = animate({
      target: '.test-element',
      effect: fadeOut,
      timing: { duration: 100 }
    });

    expect(animation).toBeDefined();
  });
});

describe('Composition', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="item-1">Item 1</div>
      <div class="item-2">Item 2</div>
      <div class="item-3">Item 3</div>
    `;
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('sequence', () => {
    test('should create sequence with animations', () => {
      const seq = sequence([
        { target: '.item-1', effect: fadeIn, timing: { duration: 100 } },
        { target: '.item-2', effect: fadeIn, timing: { duration: 100 } }
      ]);

      expect(seq).toBeDefined();
      expect(typeof seq.play).toBe('function');
    });

    test('should throw error for empty array', () => {
      expect(() => sequence([])).toThrow();
    });
  });

  describe('parallel', () => {
    test('should create parallel with animations', () => {
      const par = parallel([
        { target: '.item-1', effect: fadeIn, timing: { duration: 100 } },
        { target: '.item-2', effect: fadeIn, timing: { duration: 100 } }
      ]);

      expect(par).toBeDefined();
      expect(typeof par.play).toBe('function');
    });

    test('should throw error for empty array', () => {
      expect(() => parallel([])).toThrow();
    });
  });

  describe('stagger', () => {
    test('should create stagger animation', () => {
      const stag = stagger({
        target: '.item-1',
        effect: fadeIn,
        delay: 100
      });

      expect(stag).toBeDefined();
      expect(typeof stag.play).toBe('function');
    });
  });
});

describe('Timeline', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="box">Box</div>
      <div class="text">Text</div>
    `;
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('should create timeline', () => {
    const tl = timeline();
    expect(tl).toBeDefined();
    expect(typeof tl.to).toBe('function');
    expect(typeof tl.play).toBe('function');
  });

  test('should support .to() method', () => {
    const tl = timeline();
    const result = tl.to('.box', { effect: fadeIn, timing: { duration: 100 } });
    
    expect(result).toBe(tl); // Should return self for chaining
  });

  test('should support .from() method', () => {
    const tl = timeline();
    const result = tl.from('.box', { effect: fadeIn, timing: { duration: 100 } });
    
    expect(result).toBe(tl);
  });

  test('should support .wait() method', () => {
    const tl = timeline();
    const result = tl.wait(200);
    
    expect(result).toBe(tl);
  });

  test('should support chaining', () => {
    const tl = timeline();
    const result = tl
      .to('.box', { effect: fadeIn, timing: { duration: 100 } })
      .wait(200)
      .to('.text', { effect: fadeIn, timing: { duration: 100 } });
    
    expect(result).toBe(tl);
  });

  test('should support playback methods', () => {
    const tl = timeline()
      .to('.box', { effect: fadeIn, timing: { duration: 100 } });
    
    expect(() => tl.play()).not.toThrow();
    expect(() => tl.pause()).not.toThrow();
    expect(() => tl.resume()).not.toThrow();
  });

  test('should support destroy', () => {
    const tl = timeline()
      .to('.box', { effect: fadeIn, timing: { duration: 100 } });
    
    expect(() => tl.destroy()).not.toThrow();
  });
});

describe('Registry', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div class="test-element">Test</div>';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('should register custom effect', () => {
    import('../src/core/Registry.js').then(({ registerEffect, getEffect }) => {
      const customEffect = {
        name: 'customEffect',
        keyframes: [{ opacity: 0 }, { opacity: 1 }]
      };
      
      registerEffect('customEffect', customEffect);
      const retrieved = getEffect('customEffect');
      
      expect(retrieved).toEqual(customEffect);
    });
  });

  test('should register custom trigger', () => {
    import('../src/core/Registry.js').then(({ registerTrigger, getTrigger }) => {
      const customTrigger = {
        name: 'customTrigger',
        setup: () => () => {}
      };
      
      registerTrigger('customTrigger', customTrigger);
      const retrieved = getTrigger('customTrigger');
      
      expect(retrieved).toEqual(customTrigger);
    });
  });
});

describe('Reduced Motion', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div class="test-element">Test</div>';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('should export setReducedMotionPolicy', () => {
    const { setReducedMotionPolicy } = require('../src/core/Accessibility.js');
    expect(setReducedMotionPolicy).toBeDefined();
    expect(typeof setReducedMotionPolicy).toBe('function');
  });
});
