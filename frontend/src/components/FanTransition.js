import React, { useEffect, useState } from 'react';

/**
 * FanTransition
 * Wraps content in an animated fan-open entrance.
 * Each direct child is staggered via animation-delay.
 *
 * Props:
 *   children
 *   staggerMs — delay between each child (default: 80ms)
 *   className
 */
const FanTransition = ({ children, staggerMs = 80, className = '' }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Mount → trigger on next tick so CSS transition fires
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className={className}>
      {React.Children.map(children, (child, i) => (
        <div
          key={i}
          style={{
            animationName: visible ? 'fanOpen' : 'none',
            animationDuration: '0.45s',
            animationTimingFunction: 'var(--transition-fan)',
            animationFillMode: 'both',
            animationDelay: `${i * staggerMs}ms`,
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export default FanTransition;
