/**
 * Target Resolver
 * Resolves various target types to arrays of Elements
 */

export class TargetResolver {
  /**
   * Resolve a target to an array of Elements
   * @param {string|Element|NodeList|HTMLCollection|Function|array} target
   * @returns {Element[]}
   */
  static resolve(target) {
    if (!target) {
      throw new Error('Target cannot be null or undefined');
    }

    // String selector
    if (typeof target === 'string') {
      const elements = Array.from(document.querySelectorAll(target));
      if (elements.length === 0) {
        console.warn(`No elements found for selector: ${target}`);
      }
      return elements;
    }

    // Single Element
    if (target instanceof Element) {
      return [target];
    }

    // NodeList or HTMLCollection
    if (target instanceof NodeList || target instanceof HTMLCollection) {
      return Array.from(target);
    }

    // Function returning elements
    if (typeof target === 'function') {
      const result = target();
      return this.resolve(result);
    }

    // Array of elements
    if (Array.isArray(target)) {
      return target.filter(el => el instanceof Element);
    }

    throw new Error(`Invalid target type: ${typeof target}`);
  }

  /**
   * Check if target is valid
   */
  static isValid(target) {
    try {
      const resolved = this.resolve(target);
      return resolved.length > 0;
    } catch {
      return false;
    }
  }
}

/**
 * Convenience function for resolving targets
 * @param {string|Element|NodeList|HTMLCollection|Function|array} target
 * @returns {Element[]}
 */
export function resolveTarget(target) {
  return TargetResolver.resolve(target);
}
