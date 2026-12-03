/**
 * Types for the vendored Liquid Glass element (liquid-glass.js beside
 * this file). The library ships as one self-registering ESM bundle:
 * importing it defines the <liquid-glass> custom element. MIT License,
 * Copyright (c) 2026 zerowing — see LICENSE.txt in this folder.
 */
export declare class LiquidGlassElement extends HTMLElement {
  /** "webgl" once the shader pipeline is live, "css" in fallback mode. */
  readonly dataset: DOMStringMap;
}
