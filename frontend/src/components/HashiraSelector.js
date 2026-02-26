import { useState, useEffect } from 'react';

/**
 * HashiraSelector — Arc Fan Layout
 *
 * 9 Hashira portraits arranged in a semicircular arc.
 * On mount: portraits bloom outward from the arc centre (fan-open animation).
 * On hover: portrait lifts with ink-glow + poetic narrative panel activates.
 * On select: gold border + elevated; brief pause before onSelect fires.
 *
 * Props:
 *   hashira   — array of Hashira objects (from backend or mockData)
 *   onSelect  — called with the selected Hashira object
 *   selected  — _key of the currently selected Hashira (optional)
 */

// Arc geometry constants
const PORTRAIT = 80;     // portrait circle diameter (px)
const RADIUS   = 275;    // arc radius (px)
const ARC_FROM = -68;    // degrees left of centre
const ARC_TO   =  68;    // degrees right of centre
const CONT_W   = 680;    // container width (px)
const CONT_H   = 390;    // container height (px)
const ORIGIN_X = CONT_W / 2;
const ORIGIN_Y = CONT_H + 30; // arc pivot sits below the visible container

function arcPosition(index, total) {
  const pct = total > 1 ? index / (total - 1) : 0.5;
  const deg = ARC_FROM + pct * (ARC_TO - ARC_FROM);
  const rad = (deg * Math.PI) / 180;
  return {
    x: ORIGIN_X + RADIUS * Math.sin(rad) - PORTRAIT / 2,
    y: ORIGIN_Y - RADIUS * Math.cos(rad) - PORTRAIT / 2,
  };
}

const HashiraSelector = ({ hashira = [], onSelect, selected }) => {
  const [hovered,       setHovered]       = useState(null);
  const [spread,        setSpread]        = useState(false);
  const [clicking,      setClicking]      = useState(null);
  const [narrativeKey,  setNarrativeKey]  = useState(null);  // which hashira to show
  const [narrativeFade, setNarrativeFade] = useState(false); // opacity toggle

  // Trigger fan-open bloom on first render
  useEffect(() => {
    const id = requestAnimationFrame(() => setSpread(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Narrative panel: show on hover with a smooth fade, hide on leave
  useEffect(() => {
    let showTimer, fadeTimer;
    if (hovered) {
      setNarrativeKey(hovered);
      fadeTimer = setTimeout(() => setNarrativeFade(true), 20);
    } else {
      setNarrativeFade(false);
      showTimer = setTimeout(() => setNarrativeKey(null), 300);
    }
    return () => { clearTimeout(showTimer); clearTimeout(fadeTimer); };
  }, [hovered]);

  const handleClick = (h) => {
    setClicking(h._key);
    setTimeout(() => {
      setClicking(null);
      onSelect?.(h);
    }, 320);
  };

  const narrativeHashira = narrativeKey
    ? hashira.find((h) => h._key === narrativeKey)
    : null;

  return (
    <section style={{ textAlign: 'center' }}>
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          letterSpacing: '0.12em',
          marginBottom: '0.4rem',
          color: 'var(--ink)',
        }}
      >
        Elige tu Pilar
      </h2>
      <p style={{ fontSize: '0.85rem', color: 'var(--mist)', marginBottom: '1.5rem' }}>
        El camino que elijas definirá cada técnica que debes dominar.
      </p>

      {/* Horizontal scroll wrapper for narrow viewports */}
      <div style={{ overflowX: 'auto', overflowY: 'visible', paddingBottom: '0.5rem' }}>
        {/* Arc container */}
        <div
          style={{
            position: 'relative',
            width: CONT_W,
            height: CONT_H,
            margin: '0 auto',
            overflow: 'visible',
          }}
        >
          {hashira.map((h, i) => {
            const { x, y }   = arcPosition(i, hashira.length);
            const isSelected = selected  === h._key;
            const isHovered  = hovered   === h._key;
            const isClicking = clicking  === h._key;
            const active     = isSelected || isHovered;

            // Centre item blooms first, edges last (natural fan spread)
            const centre = (hashira.length - 1) / 2;
            const dist   = Math.abs(i - centre);
            const delay  = `${dist * 55}ms`;

            const scaleOpen   = spread ? 1 : 0.15;
            const opacityOpen = spread ? 1 : 0;

            return (
              /* Outer div: fan-open bloom from arc pivot */
              <div
                key={h._key}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  // Scale origin aligned with the arc pivot below the container
                  transformOrigin: `${PORTRAIT / 2}px ${PORTRAIT + 65}px`,
                  transform: `scale(${isClicking ? 1.18 : scaleOpen})`,
                  opacity: opacityOpen,
                  transition: [
                    `transform 0.44s cubic-bezier(0.34,1.48,0.64,1) ${delay}`,
                    `opacity   0.32s ease ${delay}`,
                  ].join(', '),
                  zIndex: active ? 3 : 1,
                }}
              >
                {/* Inner button: hover lift interaction */}
                <button
                  onClick={() => handleClick(h)}
                  onMouseEnter={() => setHovered(h._key)}
                  onMouseLeave={() => setHovered(null)}
                  title={h.title}
                  aria-pressed={isSelected}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.38rem',
                    transform: active ? 'translateY(-10px)' : 'translateY(0)',
                    transition: 'transform 0.22s ease',
                  }}
                >
                  {/* Portrait circle */}
                  <div
                    style={{
                      width: PORTRAIT,
                      height: PORTRAIT,
                      borderRadius: '50%',
                      background: h.image
                        ? `url(${h.image}) center/cover no-repeat`
                        : `radial-gradient(circle at 35% 35%, ${h.accent}, ${h.color})`,
                      border: isSelected
                        ? '3px solid var(--gold)'
                        : `2px solid ${h.color}88`,
                      boxShadow: active
                        ? `0 0 24px ${h.accent}bb, 0 0 8px ${h.accent}55, 0 4px 14px var(--shadow)`
                        : '0 2px 8px var(--shadow)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'box-shadow 0.3s ease, border 0.2s ease',
                      overflow: 'hidden',
                    }}
                  >
                    {!h.image && (
                      <span
                        style={{
                          color: 'rgba(255,255,255,0.92)',
                          fontFamily: 'var(--font-display)',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          letterSpacing: '0.05em',
                          textShadow: '0 1px 4px rgba(0,0,0,0.55)',
                          userSelect: 'none',
                          pointerEvents: 'none',
                        }}
                      >
                        {h.element}
                      </span>
                    )}
                  </div>

                  {/* Name */}
                  <span
                    style={{
                      fontSize: '0.62rem',
                      fontFamily: 'var(--font-display)',
                      color: isSelected ? 'var(--gold)' : 'var(--ink)',
                      letterSpacing: '0.04em',
                      fontWeight: isSelected ? 700 : 400,
                      textAlign: 'center',
                      lineHeight: 1.25,
                      maxWidth: PORTRAIT + 16,
                      transition: 'color 0.2s ease',
                      pointerEvents: 'none',
                    }}
                  >
                    {h.name}
                  </span>

                  {/* Difficulty dots (5 dots = difficulty/2 rounded) */}
                  <div style={{ display: 'flex', gap: '2px', pointerEvents: 'none' }}>
                    {Array.from({ length: 5 }, (_, dot) => (
                      <span
                        key={dot}
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: '50%',
                          background:
                            dot < Math.round((h.difficulty || 5) / 2)
                              ? h.accent
                              : 'var(--paper-dark)',
                          border: `1px solid ${h.color}66`,
                          display: 'inline-block',
                          transition: 'background 0.2s ease',
                        }}
                      />
                    ))}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Narrative AI panel ─────────────────────────────────────────── */}
      <div
        style={{
          minHeight: '6rem',
          marginTop: '1rem',
          padding: '0 1rem',
          transition: 'opacity 0.28s ease',
          opacity: narrativeFade ? 1 : 0,
          pointerEvents: 'none',
        }}
      >
        {narrativeHashira && (
          <div>
            <p
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: narrativeHashira.accent,
                fontFamily: 'var(--font-display)',
                marginBottom: '0.5rem',
              }}
            >
              {narrativeHashira.name} — {narrativeHashira.title}
            </p>
            <p
              style={{
                fontSize: '0.9rem',
                fontStyle: 'italic',
                color: 'var(--ink-soft)',
                lineHeight: 1.85,
                maxWidth: '560px',
                margin: '0 auto',
              }}
            >
              {narrativeHashira.poeticNarrative || narrativeHashira.description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default HashiraSelector;
