/**
 * Types for the vendored te-daybreak element (the .js beside this file;
 * see PROVENANCE.md in this folder). The pack ships as one
 * self-registering ESM bundle: importing it defines the custom
 * element. Shared API, from the pack's own headers: .checked,
 * .value, .toggle(), and a "change" CustomEvent carrying
 * { checked, value }.
 */
export declare class TeDaybreakElement extends HTMLElement {
  checked: boolean;
  value: number;
  /** Trigger the control's action programmatically. */
  toggle(user?: boolean): void;
}
