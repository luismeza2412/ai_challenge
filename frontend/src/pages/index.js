import { useState, useEffect } from 'react';
import { navigate } from 'gatsby';
import HashiraSelector from '../components/HashiraSelector';
import BrushBorder from '../components/BrushBorder';
import { HASHIRA } from '../data/mockData';
import { getHashira } from '../api/hunterRouteApi';

/**
 * Landing Page
 * Loads Hashira list from the backend (GET /hashira).
 * Falls back silently to mock data if the backend is unavailable.
 */
const IndexPage = () => {
  const [selected,    setSelected]    = useState(null);
  const [hashiraList, setHashiraList] = useState(HASHIRA);
  const [backendLive, setBackendLive] = useState(false);

  useEffect(() => {
    getHashira()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setHashiraList(data);
          setBackendLive(true);
        }
      })
      .catch(() => {
        // Backend not reachable — mock data stays active
      });
  }, []);

  const handleSelect = (hashira) => {
    setSelected(hashira._key);
    setTimeout(() => navigate(`/hashira/${hashira._key}`), 320);
  };

  return (
    <main className="page-container anim-ink">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <header style={{ textAlign: 'center', padding: '4rem 0 3rem' }}>
        <p
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--red)',
            fontFamily: 'var(--font-display)',
            marginBottom: '0.75rem',
          }}
        >
          Enciclopedia de Estilos de Respiración
        </p>

        <h1
          style={{
            fontSize: '3rem',
            lineHeight: 1.1,
            marginBottom: '1.25rem',
          }}
        >
          Breathing Style
          <br />
          <span style={{ color: 'var(--red)' }}>Encyclopedia</span>
        </h1>

        <hr className="ink-divider" style={{ maxWidth: '320px', margin: '1.5rem auto' }} />

        <p
          style={{
            maxWidth: '500px',
            margin: '0 auto',
            fontSize: '1rem',
            color: 'var(--ink-soft)',
            fontStyle: 'italic',
          }}
        >
          "El usuario no navega contenido.
          <br />
          El usuario camina hacia convertirse en un Pilar."
        </p>
      </header>

      {/* ── Hashira Selector ─────────────────────────────────────── */}
      <BrushBorder style={{ marginTop: '1rem' }}>
        <HashiraSelector
          hashira={hashiraList}
          onSelect={handleSelect}
          selected={selected}
        />
      </BrushBorder>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer
        style={{
          textAlign: 'center',
          marginTop: '3rem',
          fontSize: '0.75rem',
          color: 'var(--mist)',
          letterSpacing: '0.1em',
        }}
      >
        Selecciona un Pilar para comenzar tu entrenamiento
        {backendLive && (
          <span
            style={{
              marginLeft: '1rem',
              color: 'var(--gold)',
              fontSize: '0.65rem',
              letterSpacing: '0.12em',
            }}
          >
            ● LIVE
          </span>
        )}
      </footer>
    </main>
  );
};

export default IndexPage;
