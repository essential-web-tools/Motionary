/**
 * Motionary v1.0.0
 * A lightweight, modular animation library for the modern web.
 * Built on the Web Animations API
 * (c) 2026 Motionary Contributors
 * MIT License
 */

var Motionary = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var src_exports = {};
  __export(src_exports, {
    AnimationController: () => import_AnimationController2.AnimationController,
    GestureRecognizer: () => import_gestures.GestureRecognizer,
    GestureType: () => import_gestures.GestureType,
    Lifecycle: () => import_Lifecycle2.Lifecycle,
    Registry: () => import_Registry2.Registry,
    TargetResolver: () => import_TargetResolver2.TargetResolver,
    animate: () => animate,
    animateInertia: () => import_inertia.animateInertia,
    animateMotionPath: () => import_motionPath.animateMotionPath,
    animateSnap: () => import_snap.animateSnap,
    animateSpring: () => import_spring.animateSpring,
    applyPlugins: () => import_plugins.applyPlugins,
    chain: () => import_chain.chain,
    circularPath: () => import_motionPath.circularPath,
    createCallbackPlugin: () => import_plugins2.createCallbackPlugin,
    createEasingPlugin: () => import_plugins2.createEasingPlugin,
    debugPlugin: () => import_plugins2.debugPlugin,
    default: () => src_default,
    figureEightPath: () => import_motionPath.figureEightPath,
    gesture: () => import_gestures.gesture,
    getEffect: () => getEffect,
    getPlugin: () => import_plugins.getPlugin,
    getTrigger: () => getTrigger,
    group: () => import_group.group,
    inertia: () => import_inertia.inertia,
    inertiaScroll: () => import_inertia.inertiaScroll,
    inertiaSwipe: () => import_inertia.inertiaSwipe,
    listPlugins: () => import_plugins.listPlugins,
    motionPath: () => import_motionPath.motionPath,
    parallel: () => import_parallel.parallel,
    performancePlugin: () => import_plugins2.performancePlugin,
    registerEffect: () => registerEffect,
    registerPlugin: () => import_plugins.registerPlugin,
    registerTrigger: () => registerTrigger,
    sequence: () => import_sequence.sequence,
    setReducedMotionPolicy: () => setReducedMotionPolicy,
    snap: () => import_snap.snap,
    snapX: () => import_snap.snapX,
    snapY: () => import_snap.snapY,
    spring: () => import_spring.spring,
    springFade: () => import_spring.springFade,
    springScale: () => import_spring.springScale,
    springSlide: () => import_spring.springSlide,
    stagger: () => import_stagger.stagger,
    swipe: () => import_gestures.swipe,
    timeline: () => import_Timeline.timeline,
    unregisterPlugin: () => import_plugins.unregisterPlugin,
    version: () => version,
    wavePath: () => import_motionPath.wavePath
  });
  var import_AnimationController = require("./core/AnimationController.js");
  var import_Registry = require("./core/Registry.js");
  var import_TargetResolver = require("./core/TargetResolver.js");
  var import_Lifecycle = require("./core/Lifecycle.js");
  var import_load = require("./triggers/load.js");
  var import_hover = require("./triggers/hover.js");
  var import_click = require("./triggers/click.js");
  var import_focus = require("./triggers/focus.js");
  var import_intersection = require("./triggers/intersection.js");
  var import_resize = require("./triggers/resize.js");
  var import_keyboard = require("./triggers/keyboard.js");
  var import_manual = require("./triggers/manual.js");
  var import_AnimationController2 = require("./core/AnimationController.js");
  var import_TargetResolver2 = require("./core/TargetResolver.js");
  var import_Lifecycle2 = require("./core/Lifecycle.js");
  var import_Registry2 = require("./core/Registry.js");
  var import_sequence = require("./composition/sequence.js");
  var import_parallel = require("./composition/parallel.js");
  var import_stagger = require("./composition/stagger.js");
  var import_chain = require("./composition/chain.js");
  var import_group = require("./composition/group.js");
  var import_Timeline = require("./composition/Timeline.js");
  var import_spring = require("./physics/spring.js");
  var import_inertia = require("./physics/inertia.js");
  var import_snap = require("./physics/snap.js");
  var import_motionPath = require("./physics/motionPath.js");
  var import_plugins = require("./plugins/index.js");
  var import_plugins2 = require("./plugins/index.js");
  var import_gestures = require("./gestures/index.js");
  var import_sequence2 = require("./composition/sequence.js");
  var import_parallel2 = require("./composition/parallel.js");
  var import_stagger2 = require("./composition/stagger.js");
  var import_chain2 = require("./composition/chain.js");
  var import_group2 = require("./composition/group.js");
  var import_Timeline2 = require("./composition/Timeline.js");
  var import_spring2 = require("./physics/spring.js");
  var import_inertia2 = require("./physics/inertia.js");
  var import_snap2 = require("./physics/snap.js");
  var import_motionPath2 = require("./physics/motionPath.js");
  var import_plugins3 = require("./plugins/index.js");
  var import_plugins4 = require("./plugins/index.js");
  var import_gestures2 = require("./gestures/index.js");
  const builtInTriggers = {
    load: import_load.load,
    hover: import_hover.hover,
    click: import_click.click,
    focus: import_focus.focus,
    intersection: import_intersection.intersection,
    scroll: import_intersection.intersection,
    // alias
    resize: import_resize.resize,
    keyboard: import_keyboard.keyboard,
    manual: import_manual.manual
  };
  Object.entries(builtInTriggers).forEach(([name, trigger]) => {
    import_Registry.Registry.registerTrigger(name, trigger);
  });
  function animate(options) {
    const {
      target,
      effect,
      trigger = "manual",
      timing = {},
      autoStart = true,
      respectReducedMotion = true
    } = options;
    if (!target) {
      throw new Error("animate requires a target");
    }
    if (!effect) {
      throw new Error("animate requires an effect");
    }
    let effectDef = effect;
    if (typeof effect === "string") {
      effectDef = import_Registry.Registry.getEffect(effect);
      if (!effectDef) {
        throw new Error(`Unknown effect: ${effect}`);
      }
    }
    const controller = new import_AnimationController.AnimationController(target, effectDef, {
      timing,
      autoStart,
      respectReducedMotion
    });
    controller.create();
    let triggerConfig = trigger;
    if (typeof trigger === "string") {
      triggerConfig = { type: trigger };
    }
    const triggerType = triggerConfig.type || "manual";
    const triggerDef = import_Registry.Registry.getTrigger(triggerType);
    if (!triggerDef) {
      if (triggerType !== "manual") {
        console.warn(`Unknown trigger: ${triggerType}. Animation will not auto-play.`);
      }
      if (autoStart && triggerType === "manual") {
        controller.play();
      }
      return controller;
    }
    const targets = Array.isArray(controller.target) ? controller.target : [controller.target];
    const cleanup = triggerDef.setup(targets, (element) => {
      if (element) {
        const elementController = new import_AnimationController.AnimationController(element, effectDef, {
          timing,
          autoStart: true,
          respectReducedMotion
        });
        elementController.create();
        elementController.play();
      } else {
        controller.play();
      }
    }, triggerConfig);
    if (cleanup && typeof cleanup === "function") {
      controller._triggerCleanup = cleanup;
    }
    if (triggerType !== "manual" && !autoStart) {
      controller.cancel();
    }
    return controller;
  }
  function registerEffect(name, definition) {
    return import_Registry.Registry.registerEffect(name, definition);
  }
  function registerTrigger(name, definition) {
    return import_Registry.Registry.registerTrigger(name, definition);
  }
  function getEffect(name) {
    return import_Registry.Registry.getEffect(name);
  }
  function getTrigger(name) {
    return import_Registry.Registry.getTrigger(name);
  }
  function setReducedMotionPolicy(policy) {
    console.log(`Reduced motion policy set to: ${policy}`);
  }
  const version = "1.0.0";
  var src_default = {
    animate,
    registerEffect,
    registerTrigger,
    getEffect,
    getTrigger,
    setReducedMotionPolicy,
    AnimationController: import_AnimationController.AnimationController,
    TargetResolver: import_TargetResolver.TargetResolver,
    Lifecycle: import_Lifecycle.Lifecycle,
    Registry: import_Registry.Registry,
    sequence: import_sequence2.sequence,
    parallel: import_parallel2.parallel,
    stagger: import_stagger2.stagger,
    chain: import_chain2.chain,
    group: import_group2.group,
    timeline: import_Timeline2.timeline,
    // Physics
    spring: import_spring2.spring,
    springFade: import_spring2.springFade,
    springScale: import_spring2.springScale,
    springSlide: import_spring2.springSlide,
    inertia: import_inertia2.inertia,
    inertiaScroll: import_inertia2.inertiaScroll,
    inertiaSwipe: import_inertia2.inertiaSwipe,
    snap: import_snap2.snap,
    snapX: import_snap2.snapX,
    snapY: import_snap2.snapY,
    motionPath: import_motionPath2.motionPath,
    circularPath: import_motionPath2.circularPath,
    figureEightPath: import_motionPath2.figureEightPath,
    wavePath: import_motionPath2.wavePath,
    // Plugins
    registerPlugin: import_plugins3.registerPlugin,
    getPlugin: import_plugins3.getPlugin,
    unregisterPlugin: import_plugins3.unregisterPlugin,
    listPlugins: import_plugins3.listPlugins,
    applyPlugins: import_plugins3.applyPlugins,
    debugPlugin: import_plugins4.debugPlugin,
    performancePlugin: import_plugins4.performancePlugin,
    createCallbackPlugin: import_plugins4.createCallbackPlugin,
    createEasingPlugin: import_plugins4.createEasingPlugin,
    // Gestures
    gesture: import_gestures2.gesture,
    swipe: import_gestures2.swipe,
    GestureRecognizer: import_gestures2.GestureRecognizer,
    GestureType: import_gestures2.GestureType,
    version
  };
  return __toCommonJS(src_exports);
})();
//# sourceMappingURL=motionary.js.map
