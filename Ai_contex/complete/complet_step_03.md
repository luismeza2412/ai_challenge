# STEP 03 — COMPLETADO: Hunter Route API

## Estado
✅ Listo. No re-ejecutar nada de este paso.

## Lo que existe en disco

### Archivos creados
- `backend/api/services/HunterRouteService.js`
- `backend/api/controllers/HunterRouteController.js`

### Rutas añadidas
- `backend/config/routes.js` — 3 rutas nuevas

---

## Endpoints disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /hunter-route | Crea ruta personalizada por hashiraId |
| GET | /hunter-route | Lista todas las rutas (`?userId=` / `?hashiraId=`) |
| GET | /hunter-route/:key | Ruta por clave + técnicas requeridas |

---

## Uso principal

### Request
```http
POST http://localhost:1338/hunter-route
Content-Type: application/json

{
  "hashiraId": "water_hashira",
  "userId": "user_01"
}
```

### Response (201)
```json
{
  "route": {
    "_key": "abc123",
    "hashiraId": "water_hashira",
    "hashiraName": "Giyu Tomioka",
    "difficulty": 7,
    "estimatedTime": "3 months",
    "totalTechniques": 10,
    "userId": "user_01",
    "createdAt": 1700000000000
  },
  "requiredTechniques": [ ... ],
  "difficulty": 7,
  "estimatedTime": "3 months"
}
```

---

## Lógica interna (HunterRouteService)

1. `findByKey('hashira', hashiraId)` — carga el Hashira
2. `getTechniquesByHashira(hashiraId)` — traversal 2 hops en el grafo
3. `accumulateDifficulty()` — promedia dificultad de técnicas; fallback al campo `difficulty` del Hashira
4. `estimateTime()` — tabla: ≤3→1 mes, ≤6→2 meses, ≤8→3 meses, >8→6 meses
5. `insert('hunter_routes', doc)` — persiste el documento de ruta
6. `createEdge('route_requires_technique', ...)` — crea edges para cada técnica requerida

---

## Estado de colecciones tras este paso

- `hunter_routes` — recibe documentos via POST /hunter-route
- `route_requires_technique` — recibe edges al crear cada ruta

---

## Levantar backend

```bash
ARANGO_PASS=arango node app.js --port 1338
```

---

## Próximo paso

Continuar con STEP 04 — Frontend Base (`04_FRONTEND_ARCHITECTURE.md`).
- Estructura Gatsby
- Componentes base con tema Ukiyo-e
- Selector de Hashira (mockdata, sin backend aún)
