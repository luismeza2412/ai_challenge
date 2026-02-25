# STEP 06 — COMPLETADO: Narrativa Poética por Pilar

## Estado
✅ Listo. No re-ejecutar nada de este paso.

---

## Decisión de implementación

Las narrativas poéticas se generaron como **datos inventados en mockData.js**, sin conectar al SDK de Claude. Cada Hashira recibió un campo `poeticNarrative` con 2-3 oraciones en estilo literario japonés, escritas en español.

---

## Cambios realizados

### `frontend/src/data/mockData.js` — Campo `poeticNarrative` añadido

Cada uno de los 9 Hashira tiene ahora un campo `poeticNarrative` con su descripción poética:

| Hashira            | Tema central                              |
|--------------------|-------------------------------------------|
| Giyu Tomioka       | La fuerza en la corriente, no en el golpe |
| Kyojuro Rengoku    | La llama que forja desde adentro          |
| Tengen Uzui        | El movimiento como sinfonía devastadora   |
| Mitsuri Kanroji    | Ternura y devastación del mismo corazón   |
| Shinobu Kocho      | Elegancia y letalidad como flores         |
| Muichiro Tokito    | Moverse donde el ojo no puede seguir      |
| Gyomei Himejima    | Resistencia con el peso de la tierra      |
| Sanemi Shinazugawa | Ráfaga sin forma, sin tregua, sin aviso   |
| Obanai Iguro       | Geometría oculta que el adversario no lee |

---

### `frontend/src/pages/route/index.js` — Sección narrativa actualizada

- Reemplazó el placeholder `"Descripción poética generada por AI en STEP 06"`.
- Renderiza `hashira.poeticNarrative` (fallback a `hashira.description` si no existe).
- Firma de autoría: `— {hashira.name}, {hashira.title}` en color `hashira.accent`.
- Estilos refinados: `lineHeight: 2`, `letterSpacing`, tipografía display para el label.

---

## Estructura del campo

```js
{
  _key: 'water_hashira',
  // ... campos anteriores ...
  poeticNarrative: 'El agua no busca la victoria; la rodea. Quien camina este sendero...',
}
```

---

## Próximo paso

STEP 07 — Hashira Selector UI avanzado (07_HASHIRA_SELECTOR_UI.md).
- Revisar si quedan ítems pendientes del spec de UI del selector.
