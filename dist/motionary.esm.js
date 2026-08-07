/**
 * Motionary v1.0.0
 * A lightweight, modular animation library for the modern web.
 * Built on the Web Animations API
 * (c) 2026 Motionary Contributors
 * MIT License
 */

import { AnimationController } from "./core/AnimationController.js";
import { Registry } from "./core/Registry.js";
import { TargetResolver } from "./core/TargetResolver.js";
import { Lifecycle } from "./core/Lifecycle.js";
import { load } from "./triggers/load.js";
import { hover } from "./triggers/hover.js";
import { click } from "./triggers/click.js";
import { focus } from "./triggers/focus.js";
import { intersection } from "./triggers/intersection.js";
import { resize } from "./triggers/resize.js";
import { keyboard } from "./triggers/keyboard.js";
import { manual } from "./triggers/manual.js";
const builtInTriggers = {
  load,
  hover,
  click,
  focus,
  intersection,
  scroll: intersection,
  // alias
  resize,
  keyboard,
  manual
};
Object.entries(builtInTriggers).forEach(([name, trigger]) => {
  Registry.registerTrigger(name, trigger);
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
    effectDef = Registry.getEffect(effect);
    if (!effectDef) {
      throw new Error(`Unknown effect: ${effect}`);
    }
  }
  const controller = new AnimationController(target, effectDef, {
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
  const triggerDef = Registry.getTrigger(triggerType);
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
      const elementController = new AnimationController(element, effectDef, {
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
  return Registry.registerEffect(name, definition);
}
function registerTrigger(name, definition) {
  return Registry.registerTrigger(name, definition);
}
function getEffect(name) {
  return Registry.getEffect(name);
}
function getTrigger(name) {
  return Registry.getTrigger(name);
}
function setReducedMotionPolicy(policy) {
  console.log(`Reduced motion policy set to: ${policy}`);
}
import { AnimationController as AnimationController2 } from "./core/AnimationController.js";
import { TargetResolver as TargetResolver2 } from "./core/TargetResolver.js";
import { Lifecycle as Lifecycle2 } from "./core/Lifecycle.js";
import { Registry as Registry2 } from "./core/Registry.js";
import { sequence } from "./composition/sequence.js";
import { parallel } from "./composition/parallel.js";
import { stagger } from "./composition/stagger.js";
import { chain } from "./composition/chain.js";
import { group } from "./composition/group.js";
import { timeline } from "./composition/Timeline.js";
const version = "1.0.0";
import { sequence as seq } from "./composition/sequence.js";
import { parallel as par } from "./composition/parallel.js";
import { stagger as stag } from "./composition/stagger.js";
import { chain as ch } from "./composition/chain.js";
import { group as grp } from "./composition/group.js";
import { timeline as tl } from "./composition/Timeline.js";
var src_default = {
  animate,
  registerEffect,
  registerTrigger,
  getEffect,
  getTrigger,
  setReducedMotionPolicy,
  AnimationController,
  TargetResolver,
  Lifecycle,
  Registry,
  sequence: seq,
  parallel: par,
  stagger: stag,
  chain: ch,
  group: grp,
  timeline: tl,
  version
};
export {
  AnimationController2 as AnimationController,
  Lifecycle2 as Lifecycle,
  Registry2 as Registry,
  TargetResolver2 as TargetResolver,
  animate,
  chain,
  src_default as default,
  getEffect,
  getTrigger,
  group,
  parallel,
  registerEffect,
  registerTrigger,
  sequence,
  setReducedMotionPolicy,
  stagger,
  timeline,
  version
};
//# sourceMappingURL=motionary.esm.js.map
