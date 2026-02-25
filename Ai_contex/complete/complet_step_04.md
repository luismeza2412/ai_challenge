# STEP 04 — COMPLETADO: Frontend Base (Gatsby + Ukiyo-e)

## Estado
✅ Listo. No re-ejecutar nada de este paso.

## Lo que existe en disco

Carpeta: `/frontend` en la raíz del proyecto.

```
frontend/
├── package.json
├── gatsby-config.js
├── gatsby-browser.js          ← importa global.css
└── src/
    ├── data/
    │   └── mockData.js        ← 9 Hashira, 9 estilos, 8 técnicas mock
    ├── styles/
    │   └── global.css         ← tema Ukiyo-e (variables, animaciones, tipografía)
    ├── components/
    │   ├── BrushBorder.js     ← marco pincel (border decorativo)
    │   ├── UkiyoCard.js       ← tarjeta con acento de color + dots dificultad
    │   ├── FanTransition.js   ← animación entrada en abanico (stagger)
    │   ├── ProgressInkBar.js  ← barra de progreso con efecto tinta
    │   └── HashiraSelector.js ← grid circular 9 Hashira con hover/select
    └── pages/
        ├── index.js           ← Landing: Hero + HashiraSelector
        ├── hashira/
        │   └── [key].js       ← Detalle Hashira: estilos, técnicas, domain bar, CTA
        ├── techniques/
        │   └── index.js       ← Enciclopedia filtrable por elemento
        └── route/
            └── index.js       ← Hunter Route: checklist técnicas + stats + narrativa placeholder
```

## Instalar y correr

```bash
cd frontend
npm install
npm run develop   # → http://localhost:8000
```

## Flujo de navegación

```
/ (index)
  └── Selecciona Hashira → /hashira/:key
        └── "Trazar mi Ruta" → /route?hashiraId=:key
/techniques  ← enciclopedia filtrable por elemento
```

## Tema Ukiyo-e aplicado

| Variable | Valor |
|---|---|
| `--paper` | #f5ede0 (fondo pergamino) |
| `--ink` | #1a1208 (tinta oscura) |
| `--red` | #9b1d1d (acento rojo) |
| `--gold` | #c4960a (dorado) |
| Fuentes | Cinzel (display) + Noto Serif JP (body) |
| Animaciones | `inkSpread`, `fanOpen`, `floatUp` |

## Datos mock vs backend

| Dato | Mock | Backend (futuro) |
|---|---|---|
| Hashira | 9 en mockData.js | GET /hashira |
| Estilos | 9 en mockData.js | GET /breathing-styles |
| Técnicas | 8 parciales | GET /techniques |
| Hunter Route | calculado local | POST /hunter-route |

## Próximo paso

Continuar con STEP 05 — Hashira Selector UI avanzado (`07_HASHIRA_SELECTOR_UI.md`).
- Selector circular con transición en abanico
- Evento onSelect que llama al endpoint real POST /hunter-route
- Conecta frontend con backend
