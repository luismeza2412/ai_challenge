import React from 'react';
import { Link } from 'gatsby';
import { HASHIRA, BREATHING_STYLES, TECHNIQUES } from '../../data/mockData';
import BrushBorder from '../../components/BrushBorder';
import UkiyoCard from '../../components/UkiyoCard';
import FanTransition from '../../components/FanTransition';
import ProgressInkBar from '../../components/ProgressInkBar';

/**
 * Hashira Detail Page — /hashira/:key
 * Shows styles, techniques and a mock domain progress bar.
 */
const HashiraDetailPage = ({ params }) => {
  const hashira = HASHIRA.find((h) => h._key === params.key);

  if (!hashira) {
    return (
      <main className="page-container">
        <p>Pilar no encontrado.</p>
        <Link to="/">← Volver</Link>
      </main>
    );
  }

  const styles = BREATHING_STYLES.filter((s) => s.hashiraKey === hashira._key);
  const techniques = TECHNIQUES.filter((t) =>
    styles.some((s) => s._key === t.styleKey)
  );

  // Mock progress — 0 for fresh state
  const mockDomain = 0;

  return (
    <main className="page-container anim-ink">
      {/* ── Back ────────────────────────────────────────────────── */}
      <Link
        to="/"
        style={{
          fontSize: '0.8rem',
          letterSpacing: '0.1em',
          color: 'var(--mist)',
          display: 'inline-block',
          marginBottom: '1.5rem',
        }}
      >
        ← Elegir otro Pilar
      </Link>

      {/* ── Header ──────────────────────────────────────────────── */}
      <BrushBorder color={hashira.accent} style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', flexWrap: 'wrap' }}>
          {/* Portrait */}
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              flexShrink: 0,
              background: hashira.image
                ? `url(${hashira.image}) center/cover no-repeat`
                : `radial-gradient(circle at 35% 35%, ${hashira.accent}, ${hashira.color})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-display)',
              color: '#fff',
              fontWeight: 700,
              overflow: 'hidden',
            }}
          >
            {!hashira.image && hashira.element}
          </div>

          <div style={{ flex: 1 }}>
            <span
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: hashira.color,
                fontFamily: 'var(--font-display)',
              }}
            >
              {hashira.title}
            </span>
            <h1 style={{ fontSize: '2rem', margin: '0.2rem 0 0.5rem' }}>{hashira.name}</h1>
            <p style={{ fontStyle: 'italic', color: 'var(--ink-soft)' }}>{hashira.description}</p>

            <div style={{ marginTop: '1rem' }}>
              <ProgressInkBar
                value={mockDomain}
                label="Dominio"
                color={hashira.accent}
              />
            </div>
          </div>
        </div>
      </BrushBorder>

      {/* ── Breathing Styles ─────────────────────────────────────── */}
      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Estilos de Respiración</h2>
        <FanTransition
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem' }}
        >
          {styles.map((s) => (
            <UkiyoCard
              key={s._key}
              title={s.name}
              subtitle={`${s.totalTechniques} técnicas`}
              accent={hashira.accent}
            />
          ))}
        </FanTransition>
      </section>

      <hr className="ink-divider" />

      {/* ── Techniques ───────────────────────────────────────────── */}
      <section style={{ marginTop: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Técnicas Requeridas</h2>
        <FanTransition
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}
          staggerMs={60}
        >
          {techniques.map((t) => (
            <UkiyoCard
              key={t._key}
              title={t.name}
              subtitle={`Forma ${t.rank}`}
              accent={hashira.accent}
              difficulty={t.difficulty}
            />
          ))}
        </FanTransition>

        {techniques.length === 0 && (
          <p style={{ color: 'var(--mist)', fontStyle: 'italic' }}>
            Técnicas cargadas desde el backend al integrarse.
          </p>
        )}
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <Link to={`/route?hashiraId=${hashira._key}`}>
          <button
            style={{
              background: hashira.color,
              color: '#fff',
              border: 'none',
              padding: '0.85rem 2.5rem',
              fontFamily: 'var(--font-display)',
              fontSize: '0.9rem',
              letterSpacing: '0.12em',
              cursor: 'pointer',
              borderRadius: 'var(--radius-brush)',
              boxShadow: `0 4px 16px ${hashira.color}66`,
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = `0 8px 24px ${hashira.color}88`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = `0 4px 16px ${hashira.color}66`;
            }}
          >
            Trazar mi Ruta del Cazador →
          </button>
        </Link>
      </div>
    </main>
  );
};

export default HashiraDetailPage;
