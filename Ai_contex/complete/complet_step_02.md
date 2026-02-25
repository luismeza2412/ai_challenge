# STEP 02 — COMPLETADO: Graph Model API

## Estado
✅ Listo. No re-ejecutar nada de este paso.

## Lo que existe en disco

### Controladores creados
- `backend/api/controllers/HashiraController.js`
- `backend/api/controllers/BreathingStyleController.js`
- `backend/api/controllers/TechniqueController.js`

### ArangoService extendido
- `backend/api/services/ArangoService.js`
  - Nueva: `getStylesByHashira(hashiraKey)` — 1 hop hashira → styles
  - Nueva: `getTechniquesByStyle(styleKey)` — 1 hop style → techniques
  - Existente: `getTechniquesByHashira(hashiraKey)` — 2 hops
  - Existente: `getMasteredTechniques(userKey)`
  - Existente: `calculateDomain(userKey, hashiraKey)`

### Script de índices
- `backend/db/indexes.js`
  - Ejecutar UNA sola vez: `ARANGO_PASS=arango node backend/db/indexes.js`
  - Índices creados en: hashira, breathing_styles, techniques, users, hunter_routes, user_progress, user_mastered_technique

### Rutas registradas
- `backend/config/routes.js`

## Endpoints disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /hashira | Lista todos los Hashira |
| GET | /hashira/:key | Hashira por clave |
| GET | /hashira/:key/styles | Estilos de respiración del Hashira |
| GET | /hashira/:key/techniques | Técnicas accesibles desde el Hashira (2 hops) |
| GET | /breathing-styles | Lista todos los estilos |
| GET | /breathing-styles/:key | Estilo por clave |
| GET | /breathing-styles/:key/techniques | Técnicas del estilo (1 hop) |
| GET | /techniques | Lista todas las técnicas (`?style=<key>` opcional) |
| GET | /techniques/:key | Técnica por clave |

## Queries AQL base implementadas

```aql
-- Técnicas de un Hashira (2 hops)
FOR h IN hashira
  FILTER h._key == @hashiraKey
  FOR style IN OUTBOUND h hashira_requires_style
    FOR tech IN OUTBOUND style style_has_techniques
      RETURN DISTINCT tech

-- Estilos de un Hashira (1 hop)
FOR h IN hashira
  FILTER h._key == @hashiraKey
  FOR style IN OUTBOUND h hashira_requires_style
    RETURN DISTINCT style

-- Técnicas de un estilo (1 hop)
FOR s IN breathing_styles
  FILTER s._key == @styleKey
  FOR tech IN OUTBOUND s style_has_techniques
    RETURN DISTINCT tech
```

## Cómo levantar

```bash
ARANGO_PASS=arango node app.js --port 1338
```

Arango en: `http://localhost:8529` | DB: `demon_slayer`

## Próximo paso

Continuar con STEP 03 — Hunter Route API (`05_FEATURE_HUNTER_ROUTE.md`).
- POST /hunter-route
- Subgrafo personalizado por usuario
- Cálculo de dificultad de ruta
