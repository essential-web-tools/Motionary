/**
 * Motionary Build Script
 * Generates ESM and minified production builds using esbuild
 */

import * as esbuild from 'esbuild';
import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const srcDir = join(rootDir, 'src');
const distDir = join(rootDir, 'dist');

// Ensure dist directory exists
import { mkdirSync, existsSync } from 'fs';
if (!existsSync(distDir)) {
  mkdirSync(distDir, { recursive: true });
}

const packageJson = JSON.parse(readFileSync(join(rootDir, 'package.json'), 'utf-8'));
const version = packageJson.version;

const banner = `/**
 * Motionary v${version}
 * A lightweight, modular animation library for the modern web.
 * Built on the Web Animations API
 * (c) ${new Date().getFullYear()} Motionary Contributors
 * MIT License
 */
`;

async function build() {
  console.log('Building Motionary...');

  const commonOptions = {
    bundle: true,
    format: 'esm',
    platform: 'browser',
    target: ['es2020'],
    sourcemap: true,
    banner: { js: banner }
  };

  // Build main ESM bundle (non-minified)
  await esbuild.build({
    ...commonOptions,
    entryPoints: [join(srcDir, 'index.js')],
    outfile: join(distDir, 'motionary.esm.js'),
    minify: false,
    sourcemap: true
  });
  console.log('✓ Built motionary.esm.js');

  // Build minified production bundle
  await esbuild.build({
    ...commonOptions,
    entryPoints: [join(srcDir, 'index.js')],
    outfile: join(distDir, 'motionary.min.js'),
    minify: true,
    sourcemap: true
  });
  console.log('✓ Built motionary.min.js');

  // Build CJS bundle for Node require support
  await esbuild.build({
    ...commonOptions,
    entryPoints: [join(srcDir, 'index.js')],
    outfile: join(distDir, 'motionary.cjs.js'),
    format: 'cjs',
    minify: false,
    sourcemap: true
  });
  console.log('✓ Built motionary.cjs.js');

  // Build IIFE browser bundle for CDN usage
  await esbuild.build({
    ...commonOptions,
    entryPoints: [join(srcDir, 'index.js')],
    outfile: join(distDir, 'motionary.js'),
    format: 'iife',
    globalName: 'Motionary',
    minify: false,
    sourcemap: true
  });
  console.log('✓ Built motionary.js (IIFE)');

  // Build minified IIFE bundle
  await esbuild.build({
    ...commonOptions,
    entryPoints: [join(srcDir, 'index.js')],
    outfile: join(distDir, 'motionary.min.iife.js'),
    format: 'iife',
    globalName: 'Motionary',
    minify: true,
    sourcemap: true
  });
  console.log('✓ Built motionary.min.iife.js');

  // Generate type declarations (JSDoc-based placeholder)
  const typesContent = `/**
 * @typedef {Object} TimingOptions
 * @property {number} [duration=1000] - Animation duration in milliseconds
 * @property {number} [delay=0] - Delay before animation starts
 * @property {string} [easing='ease'] - Easing function
 * @property {number} [iterations=1] - Number of iterations
 * @property {'normal'|'reverse'|'alternate'|'alternate-reverse'} [direction='normal'] - Playback direction
 * @property {'none'|'forwards'|'backwards'|'both'} [fill='both'] - Fill mode
 * @property {number} [endDelay=0] - Delay after animation ends
 */

/**
 * @typedef {Object} TriggerOptions
 * @property {string} type - Trigger type (load, hover, click, intersection, etc.)
 * @property {boolean} [once=false] - Only trigger once
 * @property {number} [threshold=0.1] - Intersection threshold
 * @property {Element|null} [root=null] - Intersection root
 * @property {string} [rootMargin='0px'] - Intersection root margin
 * @property {number} [delay=0] - Trigger delay
 */

/**
 * @typedef {Object} AnimationOptions
 * @property {string|Element|NodeList|Array} target - Target element(s)
 * @property {Object|string} effect - Effect definition or name
 * @property {string|Object} [trigger='manual'] - Trigger configuration
 * @property {TimingOptions} [timing] - Timing options
 * @property {boolean} [autoStart=true] - Auto-start animation
 * @property {boolean} [respectReducedMotion=true] - Respect reduced motion preference
 */

/**
 * @typedef {Object} EffectDefinition
 * @property {string} name - Effect name
 * @property {Array<Object>} keyframes - Keyframe array
 * @property {Function} [setup] - Optional setup function
 */

/**
 * @typedef {Object} TriggerDefinition
 * @property {string} name - Trigger name
 * @property {Function} setup - Setup function that returns cleanup
 */

/**
 * Main animate function
 * @param {AnimationOptions} options
 * @returns {AnimationController}
 */
export function animate(options) {}

/**
 * Register a custom effect
 * @param {string} name
 * @param {EffectDefinition} definition
 */
export function registerEffect(name, definition) {}

/**
 * Register a custom trigger
 * @param {string} name
 * @param {TriggerDefinition} definition
 */
export function registerTrigger(name, definition) {}

/**
 * @param {string} name
 * @returns {EffectDefinition|null}
 */
export function getEffect(name) {}

/**
 * @param {string} name
 * @returns {TriggerDefinition|null}
 */
export function getTrigger(name) {}

/**
 * @param {'disable'|'reduce'|'simplify'} policy
 */
export function setReducedMotionPolicy(policy) {}

/**
 * Animation Controller class
 */
export class AnimationController {
  constructor(target, effect, options) {}
  create() {}
  play() {}
  pause() {}
  resume() {}
  reverse() {}
  restart() {}
  finish() {}
  cancel() {}
  destroy() {}
  getCurrentTime() {}
  setCurrentTime(time) {}
  getPlaybackRate() {}
  setPlaybackRate(rate) {}
  ready() {}
  finished() {}
  on(event, callback) {}
  off(event, callback) {}
}

/**
 * Sequence composition
 * @param {Array} animations
 */
export function sequence(animations) {}

/**
 * Parallel composition
 * @param {Array} animations
 */
export function parallel(animations) {}

/**
 * Stagger composition
 * @param {Object} options
 */
export function stagger(options) {}

/**
 * Chain composition
 * @param {Array} animations
 */
export function chain(animations) {}

/**
 * Group composition
 * @param {Array} animations
 */
export function group(animations) {}

/**
 * Timeline composition - Declarative animation sequencing
 * @param {Object} [options]
 * @param {number} [options.defaultDuration=1000]
 * @param {string} [options.defaultEasing='ease']
 * @returns {Object} Timeline instance with fluent API
 */
export function timeline(options) {}

export const version = '${version}';

export default {
  animate,
  registerEffect,
  registerTrigger,
  getEffect,
  getTrigger,
  setReducedMotionPolicy,
  AnimationController,
  sequence,
  parallel,
  stagger,
  chain,
  group,
  timeline,
  version
};
`;

  writeFileSync(join(distDir, 'motionary.d.ts'), typesContent);
  console.log('✓ Generated motionary.d.ts');

  // Print bundle sizes
  const files = [
    'motionary.esm.js',
    'motionary.min.js',
    'motionary.js',
    'motionary.min.iife.js'
  ];

  console.log('\nBundle sizes:');
  for (const file of files) {
    const filePath = join(distDir, file);
    try {
      const content = readFileSync(filePath, 'utf-8');
      const size = content.length;
      const sizeKB = (size / 1024).toFixed(2);
      console.log(`  ${file}: ${sizeKB} KB`);
    } catch (e) {
      console.log(`  ${file}: Error reading`);
    }
  }

  console.log('\n✓ Build complete!');
}

build().catch((err) => {
  console.error('Build failed:', err);
  process.exit(1);
});
