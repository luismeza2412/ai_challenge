# ArangoDB Graph Design

## Estructura Conceptual

User
 ↓
Hunter Route
 ↓
Hashira
 ↓
Breathing Styles
 ↓
Techniques

---

## Relaciones

hashira --(hashira_requires_style)--> breathing_styles
breathing_styles --(style_has_techniques)--> techniques
user --(user_mastered_technique)--> techniques
hunter_route --(route_requires_technique)--> techniques

---

## Query Base AQL

FOR h IN hashira
  FILTER h._key == @hashiraId
  FOR style IN OUTBOUND h hashira_requires_style
    FOR tech IN OUTBOUND style style_has_techniques
      RETURN tech

---

## Cálculo Dominio

dominio = técnicas_completadas / técnicas_totales