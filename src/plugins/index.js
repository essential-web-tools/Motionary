/**
 * Motionary Plugins System
 * Extensible plugin architecture for adding custom functionality
 */

/**
 * Plugin registry
 */
const plugins = new Map();

/**
 * Plugin execution context
 */
class PluginContext {
  constructor(animation, options = {}) {
    this.animation = animation;
    this.options = options;
    this.hooks = {};
  }

  /**
   * Register a hook handler
   * @param {string} name - Hook name
   * @param {Function} handler - Handler function
   */
  on(name, handler) {
    if (!this.hooks[name]) {
      this.hooks[name] = [];
    }
    this.hooks[name].push(handler);
    return this;
  }

  /**
   * Execute hooks
   * @param {string} name - Hook name
   * @param {any} data - Data to pass to handlers
   */
  async emit(name, data) {
    if (this.hooks[name]) {
      for (const handler of this.hooks[name]) {
        await handler(data, this);
      }
    }
  }

  /**
   * Get plugin options
   * @param {string} key - Option key
   * @param {any} defaultValue - Default value
   * @returns {any} Option value
   */
  getOption(key, defaultValue) {
    return this.options[key] !== undefined ? this.options[key] : defaultValue;
  }
}

/**
 * Available hook points in animation lifecycle
 */
const HookPoints = {
  BEFORE_CREATE: 'beforeCreate',
  AFTER_CREATE: 'afterCreate',
  BEFORE_PLAY: 'beforePlay',
  AFTER_PLAY: 'afterPlay',
  BEFORE_PAUSE: 'beforePause',
  AFTER_PAUSE: 'afterPause',
  BEFORE_RESUME: 'beforeResume',
  AFTER_RESUME: 'afterResume',
  BEFORE_CANCEL: 'beforeCancel',
  AFTER_CANCEL: 'afterCancel',
  BEFORE_FINISH: 'beforeFinish',
  AFTER_FINISH: 'afterFinish',
  BEFORE_DESTROY: 'beforeDestroy',
  AFTER_DESTROY: 'afterDestroy',
  ON_UPDATE: 'onUpdate'
};

/**
 * Register a plugin
 * @param {string} name - Plugin name
 * @param {Object} definition - Plugin definition
 * @param {Function} [definition.install] - Install function called when plugin is registered
 * @param {Function} [definition.hooks] - Function returning hook handlers
 */
export function registerPlugin(name, definition) {
  if (plugins.has(name)) {
    console.warn(`Plugin "${name}" is already registered. Overwriting.`);
  }

  const plugin = {
    name,
    definition,
    installed: false
  };

  plugins.set(name, plugin);

  // Call install function if provided
  if (definition.install && !plugin.installed) {
    definition.install({ name, version: '1.0.0' });
    plugin.installed = true;
  }

  return plugin;
}

/**
 * Get a registered plugin
 * @param {string} name - Plugin name
 * @returns {Object|null} Plugin definition
 */
export function getPlugin(name) {
  const plugin = plugins.get(name);
  return plugin ? plugin.definition : null;
}

/**
 * Unregister a plugin
 * @param {string} name - Plugin name
 */
export function unregisterPlugin(name) {
  const plugin = plugins.get(name);
  if (plugin && plugin.definition.uninstall) {
    plugin.definition.uninstall();
  }
  plugins.delete(name);
}

/**
 * List all registered plugins
 * @returns {Array<string>} Plugin names
 */
export function listPlugins() {
  return Array.from(plugins.keys());
}

/**
 * Apply plugins to an animation controller
 * @param {AnimationController} controller - Animation controller
 * @param {Array<string|Object>} pluginList - List of plugin names or configs
 * @returns {PluginContext} Plugin context
 */
export function applyPlugins(controller, pluginList = []) {
  const context = new PluginContext(controller);

  pluginList.forEach(pluginRef => {
    let name, options = {};

    if (typeof pluginRef === 'string') {
      name = pluginRef;
    } else if (pluginRef && typeof pluginRef === 'object') {
      name = pluginRef.name;
      options = pluginRef.options || {};
    }

    const plugin = plugins.get(name);
    if (!plugin) {
      console.warn(`Plugin "${name}" not found`);
      return;
    }

    const definition = plugin.definition;
    if (definition.hooks) {
      const hooks = definition.hooks(options, context);
      Object.entries(hooks).forEach(([hookName, handler]) => {
        context.on(hookName, handler);
      });
    }
  });

  return context;
}

/**
 * Built-in plugins
 */

/**
 * Debug plugin - logs animation lifecycle events
 */
export const debugPlugin = {
  name: 'debug',
  install(meta) {
    console.log(`[DebugPlugin] Motionary ${meta.version} debug mode enabled`);
  },
  hooks(options = {}, context) {
    const prefix = options.prefix || '[Motionary]';
    const verbose = options.verbose !== false;

    return {
      beforeCreate(data) {
        if (verbose) console.log(`${prefix} Creating animation`, data);
      },
      afterPlay(data) {
        if (verbose) console.log(`${prefix} Animation started`, data);
      },
      onPause() {
        console.log(`${prefix} Animation paused`);
      },
      onResume() {
        console.log(`${prefix} Animation resumed`);
      },
      onCancel() {
        console.log(`${prefix} Animation cancelled`);
      },
      onFinish() {
        console.log(`${prefix} Animation finished`);
      },
      onDestroy() {
        console.log(`${prefix} Animation destroyed`);
      }
    };
  }
};

/**
 * Performance plugin - measures animation timing
 */
export const performancePlugin = {
  name: 'performance',
  hooks(options = {}, context) {
    const metrics = {};

    return {
      beforeCreate(data, ctx) {
        metrics.createStart = performance.now();
      },
      afterCreate(data, ctx) {
        metrics.createEnd = performance.now();
        metrics.createDuration = metrics.createEnd - metrics.createStart;
        
        if (options.logMetrics) {
          console.log('[Performance] Create duration:', metrics.createDuration.toFixed(2), 'ms');
        }
      },
      beforePlay(data, ctx) {
        metrics.playStart = performance.now();
      },
      afterPlay(data, ctx) {
        metrics.playEnd = performance.now();
        metrics.playDuration = metrics.playEnd - metrics.playStart;
        
        if (options.logMetrics) {
          console.log('[Performance] Play duration:', metrics.playDuration.toFixed(2), 'ms');
        }
      },
      onFinish(data, ctx) {
        metrics.finishTime = performance.now();
        metrics.totalDuration = metrics.finishTime - metrics.playStart;
        
        if (options.logMetrics) {
          console.log('[Performance] Total animation duration:', metrics.totalDuration.toFixed(2), 'ms');
        }

        // Store metrics on context for retrieval
        ctx.metrics = metrics;
      }
    };
  }
};

/**
 * Callback plugin - allows custom callbacks at lifecycle points
 */
export function createCallbackPlugin(callbacks) {
  return {
    name: 'callback',
    hooks(options = {}) {
      return {
        beforeCreate: callbacks.beforeCreate,
        afterCreate: callbacks.afterCreate,
        beforePlay: callbacks.beforePlay,
        afterPlay: callbacks.afterPlay,
        beforePause: callbacks.beforePause,
        afterPause: callbacks.afterPause,
        beforeResume: callbacks.beforeResume,
        afterResume: callbacks.afterResume,
        beforeCancel: callbacks.beforeCancel,
        afterCancel: callbacks.afterCancel,
        beforeFinish: callbacks.beforeFinish,
        afterFinish: callbacks.afterFinish,
        beforeDestroy: callbacks.beforeDestroy,
        afterDestroy: callbacks.afterDestroy,
        onUpdate: callbacks.onUpdate
      };
    }
  };
}

/**
 * Easing extension plugin - adds custom easing functions
 */
export function createEasingPlugin(easings) {
  const storedEasings = new Map();

  // Register custom easings
  Object.entries(easings).forEach(([name, fn]) => {
    storedEasings.set(name, fn);
  });

  return {
    name: 'easing-extension',
    getEasing(name) {
      return storedEasings.get(name);
    },
    hooks() {
      return {};
    }
  };
}

export default {
  registerPlugin,
  getPlugin,
  unregisterPlugin,
  listPlugins,
  applyPlugins,
  PluginContext,
  HookPoints,
  // Built-in plugins
  debugPlugin,
  performancePlugin,
  createCallbackPlugin,
  createEasingPlugin
};
