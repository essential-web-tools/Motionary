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
    Lifecycle: () => import_Lifecycle2.Lifecycle,
    Registry: () => import_Registry2.Registry,
    TargetResolver: () => import_TargetResolver2.TargetResolver,
    animate: () => animate,
    chain: () => import_chain.chain,
    default: () => src_default,
    getEffect: () => getEffect,
    getTrigger: () => getTrigger,
    group: () => import_group.group,
    parallel: () => import_parallel.parallel,
    registerEffect: () => registerEffect,
    registerTrigger: () => registerTrigger,
    sequence: () => import_sequence.sequence,
    setReducedMotionPolicy: () => setReducedMotionPolicy,
    stagger: () => import_stagger.stagger,
    timeline: () => import_Timeline.timeline,
    version: () => version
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
  var import_sequence2 = require("./composition/sequence.js");
  var import_parallel2 = require("./composition/parallel.js");
  var import_stagger2 = require("./composition/stagger.js");
  var import_chain2 = require("./composition/chain.js");
  var import_group2 = require("./composition/group.js");
  var import_Timeline2 = require("./composition/Timeline.js");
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
    version
  };
  return __toCommonJS(src_exports);
})();
//# sourceMappingURL=motionary.js.map
