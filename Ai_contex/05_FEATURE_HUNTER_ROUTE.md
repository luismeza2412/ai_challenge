# Feature: Traza tu Ruta del Cazador

## Objetivo

Permitir que el usuario defina su meta:

“Quiero convertirme en Pilar del Agua”

El sistema:

- Identifica técnicas necesarias
- Genera subgrafo personalizado
- Calcula dificultad acumulada
- Estima tiempo de dominio
- Crea narrativa introductoria

---

## Endpoint

POST /hunter-route

Body:
{
  "hashiraId": "water_hashira"
}

Response:
{
  "requiredTechniques": [...],
  "difficulty": 7,
  "estimatedTime": "3 months"
}