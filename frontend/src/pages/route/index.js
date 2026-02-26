import { useState, useEffect } from 'react';
import { Link } from 'gatsby';
import { HASHIRA, TECHNIQUES, BREATHING_STYLES } from '../../data/mockData';
import BrushBorder from '../../components/BrushBorder';
import UkiyoCard from '../../components/UkiyoCard';
import FanTransition from '../../components/FanTransition';
import ProgressInkBar from '../../components/ProgressInkBar';
import { createHunterRoute } from '../../api/hunterRouteApi';

/**
 * Hunter Route Page — /route?hashiraId=water_hashira
 *
 * Calls POST /hunter-route on mount to generate a personalised route.
 * Falls back to local mock calculation if the backend is unavailable.
 */
const RoutePage = ({ location }) => {
  const params   = new URLSearchParams(location?.search || '');
  const hashiraId = params.get('hashiraId') || 'water_hashira';

  const hashira = HASHIRA.find((h) => h._key === hashiraId) || HASHIRA[0];

  // ── State ──────────────────────────────────────────────────────────
  const [routeData,  setRouteData]  = useState(null);   // backend response
  const [loading,    setLoading]    = useState(true);
  const [backendLive, setBackendLive] = useState(false);
  const [mastered,   setMastered]   = useState([]);

  // ── Backend call ───────────────────────────────────────────────────
  useEffect(() => {
    setLoading(true);
    createHunterRoute(hashiraId)
      .then((data) => {
        setRouteData(data);
        setBackendLive(true);
        setLoading(false);
      })
      .catch(() => {
        // Backend unavailable — use mock calculation
        setLoading(false);
      });
  }, [hashiraId]);

  // ── Derived data ───────────────────────────────────────────────────
  // If backend responded, use its data; otherwise fall back to mock
  const techniques = routeData?.requiredTechniques
    ?? TECHNIQUES.filter((t) =>
        BREATHING_STYLES.filter((s) => s.hashiraKey === hashira._key)
          .some((s) => s._key === t.styleKey)
      );

  const avgDifficulty = routeData?.difficulty
    ?? (techniques.length
        ? Math.round(techniques.reduce((s, t) => s + (t.difficulty || 5), 0) / techniques.length)
        : hashira.difficulty);

  const estimatedTime = routeData?.estimatedTime
    ?? (avgDifficulty <= 3 ? '1 month'
      : avgDifficulty <= 6 ? '2 months'
      : avgDifficulty <= 8 ? '3 months'
      : '6 months');

  const domain = techniques.length ? mastered.length / techniques.length : 0;

  const toggleMastered = (key) =>
    setMastered((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );

  // ── Loading state ──────────────────────────────────────────────────
  if (loading) {
    return (
      <main className="page-container">
        <div style={{ textAlign: 'center', padding: '6rem 0' }}>
          <div
            className="anim-ink"
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: hashira.image
                ? `url(${hashira.image}) center/cover no-repeat`
                : `radial-gradient(circle at 35% 35%, ${hashira.accent}, ${hashira.color})`,
              margin: '0 auto 1.5rem',
              overflow: 'hidden',
            }}
          />
          <p
            style={{
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.15em',
              color: 'var(--mist)',
              fontSize: '0.85rem',
            }}
          >
            Trazando tu ruta del cazador…
          </p>
        </div>
      </main>
    );
  }

  // ── Main render ────────────────────────────────────────────────────
  return (
    <main className="page-container anim-ink">
      <Link
        to={`/hashira/${hashira._key}`}
        style={{ fontSize: '0.8rem', color: 'var(--mist)', display: 'inline-block', marginBottom: '1.5rem' }}
      >
        ← {hashira.name}
      </Link>

      {/* ── Route Header ─────────────────────────────────────────── */}
      <BrushBorder color={hashira.accent} style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              flexShrink: 0,
              background: hashira.image
                ? `url(${hashira.image}) center/cover no-repeat`
                : `radial-gradient(circle at 35% 35%, ${hashira.accent}, ${hashira.color})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontFamily: 'var(--font-display)',
              fontSize: '0.7rem',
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
                color: hashira.color,
                fontFamily: 'var(--font-display)',
                textTransform: 'uppercase',
              }}
            >
              Ruta del Cazador{backendLive && (
                <span style={{ marginLeft: '0.6rem', color: 'var(--gold)', fontSize: '0.65rem' }}>
                  ● LIVE
                </span>
              )}
            </span>
            <h1 style={{ fontSize: '1.8rem', margin: '0.2rem 0 0.75rem' }}>
              Camino al {hashira.title}
            </h1>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <Stat label="Técnicas"      value={techniques.length}    accent={hashira.accent} />
              <Stat label="Dificultad"    value={`${avgDifficulty}/10`} accent={hashira.accent} />
              <Stat label="Tiempo estim." value={estimatedTime}          accent={hashira.accent} />
            </div>

            <ProgressInkBar value={domain} label="Dominio" color={hashira.accent} />
          </div>
        </div>
      </BrushBorder>

      {/* ── Techniques checklist ─────────────────────────────────── */}
      <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
        Técnicas a Dominar ({mastered.length}/{techniques.length})
      </h2>

      <FanTransition
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}
        staggerMs={55}
      >
        {techniques.map((t) => {
          const done = mastered.includes(t._key);
          return (
            <div
              key={t._key}
              onClick={() => toggleMastered(t._key)}
              style={{ cursor: 'pointer', opacity: done ? 0.6 : 1, transition: 'opacity 0.2s' }}
            >
              <UkiyoCard
                title={t.name}
                subtitle={`Forma ${t.rank}${done ? ' ✓' : ''}`}
                accent={done ? 'var(--mist)' : hashira.accent}
                difficulty={t.difficulty}
              />
            </div>
          );
        })}
      </FanTransition>

      {techniques.length === 0 && (
        <p style={{ color: 'var(--mist)', fontStyle: 'italic' }}>
          Técnicas se cargarán desde el backend al integrar ArangoDB.
        </p>
      )}

      {/* ── Poetic Narrative (STEP 06) ────────────────────────────── */}
      <BrushBorder style={{ marginTop: '3rem' }} color="var(--gold)">
        <p
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.18em',
            color: 'var(--gold)',
            fontFamily: 'var(--font-display)',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}
        >
          Narrativa del Pilar
        </p>
        <p
          style={{
            fontSize: '0.95rem',
            fontStyle: 'italic',
            color: 'var(--ink-soft)',
            lineHeight: 2,
            marginBottom: '0.5rem',
          }}
        >
          {hashira.poeticNarrative || hashira.description}
        </p>
        <p
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.1em',
            color: hashira.accent,
            fontFamily: 'var(--font-display)',
            marginTop: '0.75rem',
          }}
        >
          — {hashira.name}, {hashira.title}
        </p>
      </BrushBorder>

      {/* ── Future Features (STEP 08) ─────────────────────────────── */}
      <div style={{ marginTop: '3.5rem' }}>
        <p
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--mist)',
            fontFamily: 'var(--font-display)',
            marginBottom: '1.25rem',
            textAlign: 'center',
          }}
        >
          — Habilidades que desbloquearás —
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '1rem',
          }}
        >
          <LockedFeature
            icon="影"
            title="Reflejo del Pilar"
            description="Al 80% de dominio: avatar estilo Ukiyo-e y título exclusivo generado para ti."
            threshold="80% dominio"
            current={domain}
            required={0.8}
          />
          <LockedFeature
            icon="戦"
            title="Simulador de Combate"
            description="Elige meta, nivel y elemento. Un enemigo simbólico emerge y la IA recomienda tu técnica."
            threshold="Completar ruta"
            current={domain}
            required={1.0}
          />
          <LockedFeature
            icon="月"
            title="Evento: Luna Roja"
            description="Entrenamiento bajo la luna roja — multiplicador de progreso por tiempo limitado."
            threshold="Evento temporal"
            current={0}
            required={Infinity}
          />
        </div>
      </div>
    </main>
  );
};

const LockedFeature = ({ icon, title, description, threshold, current, required }) => {
  const unlocked = isFinite(required) && current >= required;
  return (
    <div
      style={{
        border: '1px solid var(--paper-dark)',
        borderRadius: '4px',
        padding: '1.25rem 1rem',
        position: 'relative',
        opacity: unlocked ? 1 : 0.55,
        background: 'var(--paper)',
        filter: unlocked ? 'none' : 'grayscale(0.4)',
        transition: 'opacity 0.3s ease',
      }}
    >
      {/* Lock badge */}
      {!unlocked && (
        <span
          style={{
            position: 'absolute',
            top: '0.6rem',
            right: '0.6rem',
            fontSize: '0.6rem',
            letterSpacing: '0.08em',
            color: 'var(--mist)',
            fontFamily: 'var(--font-display)',
            background: 'var(--paper-dark)',
            padding: '0.15rem 0.4rem',
            borderRadius: '2px',
          }}
        >
          🔒 {threshold}
        </span>
      )}

      {/* Kanji icon */}
      <div
        style={{
          fontSize: '2rem',
          fontFamily: 'var(--font-display)',
          color: 'var(--mist)',
          marginBottom: '0.6rem',
          lineHeight: 1,
        }}
      >
        {icon}
      </div>

      <p
        style={{
          fontSize: '0.78rem',
          fontFamily: 'var(--font-display)',
          letterSpacing: '0.06em',
          color: 'var(--ink)',
          fontWeight: 700,
          marginBottom: '0.4rem',
        }}
      >
        {title}
      </p>
      <p style={{ fontSize: '0.78rem', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
        {description}
      </p>
    </div>
  );
};

const Stat = ({ label, value, accent }) => (
  <div>
    <div
      style={{
        fontSize: '0.65rem',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--mist)',
        fontFamily: 'var(--font-display)',
      }}
    >
      {label}
    </div>
    <div style={{ fontSize: '1.2rem', fontFamily: 'var(--font-display)', color: accent, fontWeight: 700 }}>
      {value}
    </div>
  </div>
);

export default RoutePage;
