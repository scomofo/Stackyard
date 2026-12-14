import test from "node:test";
import assert from "node:assert/strict";
import { allowsPlaygroundShortcut } from "./shortcuts.ts";

test("Space uses native Pause and Clear activation while the yard keeps its shortcuts", (t) => {
  class Target {
    control: string | null;
    constructor(control: string | null) { this.control = control; }
    closest(selector: string) { return this.control && selector.split(", ").includes(this.control) ? this : null; }
  }
  const original = Object.getOwnPropertyDescriptor(globalThis, "Element");
  Object.defineProperty(globalThis, "Element", { configurable: true, value: Target });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "Element", original);
    else Reflect.deleteProperty(globalThis, "Element");
  });
  function key(target: Target, modifiers = {}) {
    return { target, code: "Space", ...modifiers } as unknown as KeyboardEvent;
  }
  for (const control of ["button", "input", "[role='slider']"]) {
    assert.equal(allowsPlaygroundShortcut(key(new Target(control))), false);
  }
  assert.equal(allowsPlaygroundShortcut(key(new Target(null))), true);
  assert.equal(allowsPlaygroundShortcut(key(new Target(null), { ctrlKey: true })), false);
});
