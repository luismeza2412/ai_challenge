import React, { useState } from 'react';
import { Link } from 'gatsby';
import { HASHIRA, BREATHING_STYLES, TECHNIQUES } from '../../data/mockData';
import UkiyoCard from '../../components/UkiyoCard';
import FanTransition from '../../components/FanTransition';
import BrushBorder from '../../components/BrushBorder';

/**
 * Techniques Encyclopedia — /techniques
 * Filterable list of all techniques by Hashira/element.
 */
const TechniquesPage = () => {
  const [filterKey, setFilterKey] = useState('all');

  const filtered = filterKey === 'all'
    ? TECHNIQUES
    : TECHNIQUES.filter((t) => {
        const style = BREATHING_STYLES.find((s) => s._key === t.styleKey);
        return style?.hashiraKey === filterKey;
      });

  const activeHashira = HASHIRA.find((h) => h._key === filterKey);
  const accent = activeHashira?.accent || 'var(--red)';

  return (
    <main className="page-container anim-ink">
      <Link
        to="/"
        style={{ fontSize: '0.8rem', color: 'var(--mist)', display: 'inline-block', marginBottom: '1.5rem' }}
      >
        ← Inicio
      </Link>

      <h1 style={{ marginBottom: '0.5rem' }}>Enciclopedia de Técnicas</h1>
      <p style={{ color: 'var(--mist)', marginBottom: '2rem', fontSize: '0.9rem' }}>
        {TECHNIQUES.length} técnicas registradas
      </p>

      {/* ── Filter bar ───────────────────────────────────────────── */}
      <BrushBorder style={{ marginBottom: '2rem', padding: '1rem 1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--mist)', marginRight: '0.25rem' }}>
            FILTRAR:
          </span>
          <FilterChip label="Todos" value="all" current={filterKey} onClick={setFilterKey} />
          {HASHIRA.map((h) => (
            <FilterChip
              key={h._key}
              label={h.element}
              value={h._key}
              current={filterKey}
              onClick={setFilterKey}
              color={h.color}
              accent={h.accent}
            />
          ))}
        </div>
      </BrushBorder>

      {/* ── Grid ─────────────────────────────────────────────────── */}
      <FanTransition
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}
        staggerMs={50}
      >
        {filtered.map((t) => (
          <UkiyoCard
            key={t._key}
            title={t.name}
            subtitle={`Forma ${t.rank}`}
            accent={accent}
            difficulty={t.difficulty}
          />
        ))}
      </FanTransition>

      {filtered.length === 0 && (
        <p style={{ color: 'var(--mist)', fontStyle: 'italic', marginTop: '2rem' }}>
          Sin técnicas para este filtro en el mock. Conectar al backend para ver todas.
        </p>
      )}
    </main>
  );
};

const FilterChip = ({ label, value, current, onClick, color = 'var(--ink)', accent }) => {
  const active = current === value;
  return (
    <button
      onClick={() => onClick(value)}
      style={{
        padding: '0.3rem 0.85rem',
        borderRadius: '999px',
        border: `1px solid ${active ? (accent || color) : 'var(--paper-dark)'}`,
        background: active ? (accent || color) : 'transparent',
        color: active ? '#fff' : color,
        fontSize: '0.75rem',
        letterSpacing: '0.08em',
        cursor: 'pointer',
        fontFamily: 'var(--font-display)',
        transition: 'all 0.2s ease',
      }}
    >
      {label}
    </button>
  );
};

export default TechniquesPage;
