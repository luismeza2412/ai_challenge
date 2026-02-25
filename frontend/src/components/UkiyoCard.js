import React from 'react';
import BrushBorder from './BrushBorder';

/**
 * UkiyoCard
 * General-purpose card with Ukiyo-e styling.
 *
 * Props:
 *   title       — card heading
 *   subtitle    — secondary label (element, type, etc.)
 *   description — body text
 *   accent      — accent color for the top bar
 *   difficulty  — 1-10 difficulty number (optional)
 *   onClick     — click handler
 *   children    — extra content rendered below description
 */
const UkiyoCard = ({
  title,
  subtitle,
  description,
  accent = 'var(--red)',
  difficulty,
  onClick,
  children,
}) => {
  const cardStyle = {
    cursor: onClick ? 'pointer' : 'default',
    transition: 'transform 0.25s var(--transition-fan), box-shadow 0.25s ease',
    userSelect: 'none',
  };

  const hoverHandlers = onClick
    ? {
        onMouseEnter: (e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = `0 8px 24px var(--shadow)`;
        },
        onMouseLeave: (e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        },
      }
    : {};

  return (
    <div style={cardStyle} onClick={onClick} {...hoverHandlers} className="anim-fan">
      <BrushBorder color={accent} style={{ padding: '0' }}>
        {/* Accent bar */}
        <div
          style={{
            height: '4px',
            background: `linear-gradient(to right, ${accent}, transparent)`,
            borderRadius: '2px 2px 0 0',
          }}
        />

        <div style={{ padding: '1.25rem 1.5rem' }}>
          {subtitle && (
            <span
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: accent,
                fontFamily: 'var(--font-display)',
              }}
            >
              {subtitle}
            </span>
          )}

          <h3
            style={{
              margin: '0.25rem 0 0.5rem',
              fontSize: '1.15rem',
              fontFamily: 'var(--font-display)',
            }}
          >
            {title}
          </h3>

          {description && (
            <p style={{ fontSize: '0.88rem', lineHeight: 1.7 }}>{description}</p>
          )}

          {difficulty !== undefined && (
            <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--mist)', letterSpacing: '0.1em' }}>
                DIFICULTAD
              </span>
              <DifficultyDots value={difficulty} accent={accent} />
            </div>
          )}

          {children}
        </div>
      </BrushBorder>
    </div>
  );
};

/** Ten dots representing difficulty 1–10 */
const DifficultyDots = ({ value, accent }) => (
  <div style={{ display: 'flex', gap: '3px' }}>
    {Array.from({ length: 10 }, (_, i) => (
      <span
        key={i}
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: i < value ? accent : 'var(--paper-dark)',
          border: `1px solid ${i < value ? accent : 'var(--mist)'}`,
          display: 'inline-block',
        }}
      />
    ))}
  </div>
);

export default UkiyoCard;
