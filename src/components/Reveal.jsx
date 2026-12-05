import { useReveal } from '../hooks/useReveal.js';

/**
 * Fades and slides its children in when they enter the viewport.
 * Hidden styles use Tailwind's `motion-safe:` variant, so users who prefer reduced motion
 * never see content hidden or animated, even before JavaScript runs the observer.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      data-revealed={visible}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`motion-safe:transition motion-safe:duration-700 motion-safe:ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'motion-safe:translate-y-6 motion-safe:opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}
