# STEP 01 — COMPLETADO: Backend Infraestructura

## Estado
✅ Listo. No re-ejecutar nada de este paso.

## Lo que existe en disco

Carpeta: `/backend` en la raíz del proyecto.

Framework: SailsJS + Node 20
DB driver: arangojs (instalado)

Archivos clave:
- `backend/config/arangodb.js` — configuración de conexión y definición de colecciones
- `backend/api/hooks/arangodb/index.js` — hook que conecta y crea DB/colecciones/grafo al levantar Sails
- `backend/api/services/ArangoService.js` — CRUD genérico + queries AQL del grafo
- `backend/db/seed.js` — seed ya ejecutado, no volver a correr

## Estado ArangoDB

Contenedor: `arango-demon-slayer` corriendo en `http://localhost:8529`
Password: `arango`
Database: `demon_slayer`

Colecciones creadas:
- Document: users, hashira, breathing_styles, techniques, goals, hunter_routes, user_progress, technique_poetic_logs
- Edge: hashira_requires_style, style_has_techniques, user_mastered_technique, route_requires_technique

Grafo: `demon_slayer_graph` con las 4 edge definitions activas.

## Datos cargados

9 Hashira, 9 estilos de respiración, 21 técnicas.
Edges creados: hashira → styles → techniques.

## Puerto backend

Sails corre en `http://localhost:1338`
Levantar con: `ARANGO_PASS=arango node app.js --port 1338`

## Próximo paso

Continuar con STEP 02 — Graph Model (`03_GRAPH_MODEL.md`).
La DB y colecciones ya existen. Solo generar scripts AQL e índices.
