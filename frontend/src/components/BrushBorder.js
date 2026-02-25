import React from 'react';

/**
 * BrushBorder
 * Wraps children in a container that simulates hand-painted brush borders.
 *
 * Props:
 *   color   — border ink color (default: var(--ink))
 *   style   — extra inline styles
 *   className
 */
const BrushBorder = ({ children, color, style = {}, className = '' }) => {
  const borderColor = color || 'var(--ink)';

  const containerStyle = {
    position: 'relative',
    padding: '1.5rem',
    background: 'var(--paper)',
    ...style,
  };

  // Four pseudo-corners drawn via box-shadows simulate a brush-painted frame
  const frameStyle = {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    border: `2px solid ${borderColor}`,
    borderRadius: 'var(--radius-brush)',
    opacity: 0.6,
    // offset copy gives the double-stroke brushwork effect
    boxShadow: `2px 2px 0 1px ${borderColor}22, -1px -1px 0 1px ${borderColor}11`,
  };

  return (
    <div style={containerStyle} className={`brush-border ${className}`}>
      <div style={frameStyle} aria-hidden="true" />
      {children}
    </div>
  );
};

export default BrushBorder;
