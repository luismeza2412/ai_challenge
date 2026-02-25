# STEP 05 — COMPLETADO: Hashira Selector UI Avanzado

## Estado
✅ Listo. No re-ejecutar nada de este paso.

---

## Cambios realizados

### `frontend/src/components/HashiraSelector.js` — Reescrito
- Layout circular: 9 retratos posicionados en un **arco de 136°** (−68° a +68°) usando coordenadas polares.
- **Animación fan-open al montar**: cada ítem bloom desde el pivote del arco (`scale(0.15)` → `scale(1)`) con easing spring `cubic-bezier(0.34,1.48,0.64,1)`.
- Stagger: el ítem central aparece primero, los extremos últimos (delay por distancia al centro).
- **Hover**: `translateY(-10px)` + ink-glow en el borde del retrato.
- **Click**: breve `scale(1.18)` de confirmación (320ms) antes de llamar `onSelect`.
- **Selected**: borde dorado (`var(--gold)`) + z-index elevado.
- Props: `hashira` (array), `onSelect`, `selected`.
- Dots de dificultad (5 puntos = difficulty/2 redondeado).
- Wrapper con `overflow-x: auto` para pantallas estrechas.

#### Geometría del arco (constantes):
| Constante  | Valor  |
|------------|--------|
| PORTRAIT   | 80px   |
| RADIUS     | 275px  |
| ARC_FROM   | −68°   |
| ARC_TO     | +68°   |
| CONT_W     | 680px  |
| CONT_H     | 390px  |
| ORIGIN_X   | 340px  |
| ORIGIN_Y   | 420px (bajo el contenedor) |

---

### `frontend/src/pages/index.js` — Backend integrado
- `useEffect` → llama `getHashira()` al montar.
- Estado `hashiraList`: inicia con `HASHIRA` mock, se sobreescribe si backend responde.
- Estado `backendLive`: muestra indicador `● LIVE` (dorado) en el footer cuando el backend responde.
- Pasa `hashira={hashiraList}` al componente `HashiraSelector`.
- Fallback silencioso si `localhost:1338` no está corriendo.

---

### `frontend/src/pages/route/index.js` — Backend integrado
- `useEffect` → llama `createHunterRoute(hashiraId)` al montar (POST /hunter-route).
- **Loading state**: spinner circular con `anim-ink` mientras espera.
- Si backend responde: usa `routeData.requiredTechniques`, `.difficulty`, `.estimatedTime`.
- Si backend falla: cálculo local desde mockData (igual que antes).
- Indicador `● LIVE` junto al título "Ruta del Cazador" cuando viene del backend.

---

### `frontend/src/styles/global.css` — Nuevo keyframe
```css
@keyframes inkPulse {
  0%   { box-shadow: 0 0 0   0px currentColor; }
  50%  { box-shadow: 0 0 18px 6px currentColor; }
  100% { box-shadow: 0 0 0   0px currentColor; }
}
.anim-pulse { animation: inkPulse 1.4s ease-in-out infinite; }
```

---

## Flujo backend vs mock

| Condición              | Hashira en index | Técnicas en route | Dificultad / Tiempo |
|------------------------|------------------|-------------------|---------------------|
| Backend `localhost:1338` activo | GET /hashira (real) | POST /hunter-route (real) | Del backend |
| Backend no disponible  | mockData.js       | Cálculo local      | Cálculo local       |

---

## Cómo probar

```bash
# Frontend solo (mock data):
cd frontend
npm run develop   # → http://localhost:8000

# Frontend + Backend (datos reales):
# Terminal 1:
cd backend && sails lift
# Terminal 2:
cd frontend && npm run develop
```

---

## Próximo paso

STEP 06 — generación narrativa poética por Pilar (06_CONTENT_DOMAIN_SPEC.md).
- Conectar al agente Claude para generar la descripción poética en `/route`
- Reemplazar el placeholder "Descripción generada por AI en STEP 06"
