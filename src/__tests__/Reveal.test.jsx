import { afterEach, describe, expect, it } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import Reveal from '../components/Reveal.jsx';
import { mockIntersectionObserver, mockReducedMotion } from '../test/utils.js';

const originalIO = window.IntersectionObserver;
const originalMatchMedia = window.matchMedia;

afterEach(() => {
  window.IntersectionObserver = originalIO;
  window.matchMedia = originalMatchMedia;
});

const renderReveal = (props) =>
  render(
    <Reveal {...props}>
      <p>content</p>
    </Reveal>,
  ).container.firstChild;

describe('Reveal scroll animation (FR-11, US-08)', () => {
  it('stays hidden until the element intersects, then reveals once', () => {
    mockReducedMotion(false);
    const io = mockIntersectionObserver();
    const wrapper = renderReveal();

    expect(wrapper).toHaveAttribute('data-revealed', 'false');
    expect(wrapper.className).toContain('motion-safe:opacity-0');

    act(() => io.intersectAll(false));
    expect(wrapper).toHaveAttribute('data-revealed', 'false');

    act(() => io.intersectAll(true));
    expect(wrapper).toHaveAttribute('data-revealed', 'true');
    expect(wrapper.className).toContain('opacity-100');
    expect(io.instances[0].disconnect).toHaveBeenCalled();
  });

  it('shows content immediately when the user prefers reduced motion (AC-15)', () => {
    mockReducedMotion(true);
    const io = mockIntersectionObserver();
    const wrapper = renderReveal();

    expect(wrapper).toHaveAttribute('data-revealed', 'true');
    expect(io.instances).toHaveLength(0); // no observer is even created
  });

  it('shows content immediately when IntersectionObserver is unavailable', () => {
    mockReducedMotion(false);
    delete window.IntersectionObserver;
    expect(renderReveal()).toHaveAttribute('data-revealed', 'true');
  });

  it('only uses motion-safe hidden styles, so reduced-motion CSS never hides content', () => {
    mockReducedMotion(false);
    mockIntersectionObserver();
    const classes = renderReveal().className.split(/\s+/);
    for (const cls of classes.filter((c) => /opacity-0|translate-y-6/.test(c))) {
      expect(cls.startsWith('motion-safe:')).toBe(true);
    }
  });

  it('applies a transition delay for staggered items', () => {
    mockReducedMotion(false);
    mockIntersectionObserver();
    expect(renderReveal({ delay: 240 })).toHaveStyle({ transitionDelay: '240ms' });
    expect(screen.getByText('content')).toBeInTheDocument();
  });
});
