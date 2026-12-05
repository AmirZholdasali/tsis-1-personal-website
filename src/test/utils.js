import { vi } from 'vitest';

/** Mock matchMedia so `prefers-reduced-motion` resolves to `reduced`. */
export function mockReducedMotion(reduced) {
  window.matchMedia = vi.fn().mockImplementation((query) => ({
    matches: reduced && query.includes('prefers-reduced-motion'),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

/** Install a controllable IntersectionObserver mock and return a trigger helper. */
export function mockIntersectionObserver() {
  const instances = [];
  class MockIO {
    constructor(callback, options) {
      this.callback = callback;
      this.options = options;
      this.elements = [];
      this.disconnect = vi.fn();
      instances.push(this);
    }
    observe(el) {
      this.elements.push(el);
    }
    unobserve() {}
  }
  window.IntersectionObserver = MockIO;
  return {
    instances,
    intersectAll(isIntersecting = true) {
      instances.forEach((io) =>
        io.callback(io.elements.map((target) => ({ target, isIntersecting }))),
      );
    },
  };
}

/** Collect every leaf key path of a nested object ("a.b.c"); arrays count as leaves. */
export function keyPaths(obj, prefix = '') {
  return Object.entries(obj).flatMap(([key, value]) =>
    value && typeof value === 'object' && !Array.isArray(value)
      ? keyPaths(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}
