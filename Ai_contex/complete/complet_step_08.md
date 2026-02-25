# STEP 08 — COMPLETADO: Features Futuras

## Estado
✅ Listo. No re-ejecutar nada de este paso.

---

## Decisión de implementación

Las 3 features del spec son **funcionalidades futuras** — no tienen lógica implementada todavía.
Se representan como **tarjetas bloqueadas** al final de `/route`, visibles pero inaccesibles,
comunicando el roadmap al usuario dentro de la propia experiencia.

---

## Cambios realizados

### `frontend/src/pages/route/index.js`

**Nuevo componente `LockedFeature`:**
```
Props: icon, title, description, threshold, current, required
```
- Si `current >= required`: tarjeta desbloqueada (opacity 1, sin filtro, sin lock badge).
- Si no: tarjeta bloqueada (opacity 0.55, grayscale 0.4, badge "🔒 {threshold}").
- Ícono kanji en display typeface.

**Nueva sección al final de la página:**
```
— Habilidades que desbloquearás —

┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│ 影               │  │ 戦               │  │ 月               │
│ Reflejo del      │  │ Simulador de     │  │ Evento:          │
│ Pilar            │  │ Combate          │  │ Luna Roja        │
│ 🔒 80% dominio  │  │ 🔒 Completar    │  │ 🔒 Evento       │
│                  │  │    ruta          │  │    temporal      │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

---

## Mapa de desbloqueo

| Feature                  | Ícono | Condición de desbloqueo        | Lógica `current >= required` |
|--------------------------|-------|-------------------------------|-------------------------------|
| Reflejo del Pilar        | 影    | 80% dominio de técnicas        | `domain >= 0.8`              |
| Simulador de Combate     | 戦    | 100% ruta completa             | `domain >= 1.0`              |
| Evento: Luna Roja        | 月    | Evento temporal externo        | `Infinity` (siempre bloqueado) |

`domain` = `mastered.length / techniques.length` — ya calculado en el estado de la página.

---

## Próximo paso

STEP 09 — Fases de ejecución (09_EXECUTION_PHASES.md).
