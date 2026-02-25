# Content Domain Specification
Breathing Style Encyclopedia

---

## 1. Propósito

Definir la información estructurada que debe existir en la base de datos
para soportar la experiencia del usuario.

Este documento describe:
- Entidades del dominio
- Relaciones
- Atributos requeridos
- Contenido mínimo esperado

No define implementación técnica.
No define lógica de generación.
Solo define datos persistentes.

---

# 2. Entidades Principales

El sistema debe contener las siguientes colecciones:

- hashira
- breathing_styles
- techniques
- technique_variants
- hashira_requirements
- progress_states
- titles_unlockables
- lore_entries

---

# 3. Hashira (Pilares)

Representan la meta final del usuario.

Cada registro debe contener:

- id
- name
- title
- element
- philosophy
- difficultyLevel (1-10)
- portraitAsset
- unlockCondition

Ejemplo conceptual:

{
  "id": "water_hashira",
  "name": "Pilar del Agua",
  "element": "Water",
  "difficultyLevel": 7,
  "philosophy": "Fluir antes de cortar."
}

Debe existir al menos 5 Hashira definidos.

---

# 4. Breathing Styles

Cada Hashira está asociado a uno o más estilos de respiración.

Campos requeridos:

- id
- name
- element
- originHashira
- complexityTier (1-5)
- totalForms

Debe existir relación clara entre:
hashira → breathing_styles

---

# 5. Techniques (Formas)

Cada estilo contiene múltiples técnicas.

Campos requeridos:

- id
- name
- formNumber
- styleId
- difficulty
- staminaCost
- focusRequirement
- unlockThreshold
- description
- trainingHint

Debe existir mínimo:
7 técnicas por estilo principal.

---

# 6. Technique Variants

Una técnica puede tener variantes según nivel de dominio.

Campos:

- techniqueId
- masteryLevel (1-3)
- narrativeTitle
- narrativeDescription
- visualEffect

---

# 7. Hashira Requirements

Define qué debe cumplir el usuario para convertirse en ese Pilar.

Campos:

- hashiraId
- requiredTechniques
- minimumAverageDifficulty
- minimumMasteryLevel
- minimumProgressPercentage

---

# 8. Progress States

Define mensajes y estados visuales.

Campos:

- stateId
- minPercentage
- maxPercentage
- stateTitle
- stateDescription
- visualTheme

Ejemplo:

{
  "stateId": "breathing_unstable",
  "minPercentage": 0,
  "maxPercentage": 20,
  "stateTitle": "Respiración Inestable"
}

---

# 9. Unlockable Titles

Títulos que el usuario puede desbloquear.

Campos:

- id
- title
- conditionType
- thresholdValue
- description

Ejemplo:

- "Aprendiz del Flujo"
- "Espada Silenciosa"
- "Llama Ascendente"

---

# 10. Lore Entries

Entradas opcionales de enciclopedia narrativa.

Campos:

- id
- relatedEntityType (hashira | style | technique)
- relatedEntityId
- loreText
- historicalNote
- eraReference

---

# 11. Reglas del Dominio

1. Un Hashira debe tener al menos un estilo.
2. Un estilo debe tener mínimo 5 técnicas.
3. Cada técnica debe tener al menos 1 variante narrativa.
4. No puede existir técnica sin estilo.
5. No puede existir estilo sin Hashira asociado.

---

# 12. Criterios de Completitud del Dominio

El dominio está completo si:

- Existen al menos 5 Hashira.
- Cada Hashira tiene 1 estilo principal.
- Cada estilo tiene 7 técnicas.
- Existen al menos 3 estados de progreso.
- Existen al menos 5 títulos desbloqueables.
- Cada técnica tiene descripción fija almacenada.

---

# 13. Fuera de Alcance

Este documento no define:

- Cómo se generan textos.
- Cómo se calcula progreso.
- Cómo se implementan consultas.
- Cómo se renderiza en frontend.