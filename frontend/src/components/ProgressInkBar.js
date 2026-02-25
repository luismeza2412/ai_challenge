import React from 'react';

/**
 * ProgressInkBar
 * Visual progress bar styled as ink bleeding across paper.
 *
 * Props:
 *   value     — 0–1 (completed / total)
 *   label     — optional text above the bar
 *   color     — ink color (default: var(--red))
 *   showPct   — show percentage label (default: true)
 */
const ProgressInkBar = ({ value = 0, label, color = 'var(--red)', showPct = true }) => {
  const pct = Math.min(Math.max(value, 0), 1);
  const pctDisplay = Math.round(pct * 100);

  return (
    <div style={{ width: '100%' }}>
      {(label || showPct) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '0.35rem',
            fontSize: '0.78rem',
            fontFamily: 'var(--font-display)',
            letterSpacing: '0.08em',
            color: 'var(--ink-soft)',
          }}
        >
          {label && <span>{label}</span>}
          {showPct && <span style={{ color }}>{pctDisplay}%</span>}
        </div>
      )}

      {/* Track */}
      <div
        style={{
          width: '100%',
          height: '8px',
          background: 'var(--paper-dark)',
          borderRadius: '0 4px 4px 0',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Ink fill */}
        <div
          style={{
            height: '100%',
            width: `${pctDisplay}%`,
            background: `linear-gradient(to right, ${color}cc, ${color})`,
            borderRadius: '0 4px 4px 0',
            transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
          }}
        >
          {/* Bleeding edge */}
          <div
            style={{
              position: 'absolute',
              right: '-2px',
              top: '-2px',
              bottom: '-2px',
              width: '6px',
              background: color,
              borderRadius: '50%',
              opacity: 0.7,
              filter: 'blur(2px)',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressInkBar;
