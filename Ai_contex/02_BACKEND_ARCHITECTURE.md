# Backend Specification

crear folder /backend en la raiz de AI_challenge

## Framework
Node + SailsJS

## Base de Datos
ArangoDB (Graph + Document Model)

---

# Docker 
puedes hacer pull de la imagen de arangodb/arangodb:latest y crear el contenedor tengo docker corriendo en local


---

# Colecciones (Documents)

users
hashira
breathing_styles
techniques
goals
hunter_routes
user_progress
technique_poetic_logs

---

# Edge Collections (Graph)

hashira_requires_style
style_has_techniques
user_mastered_technique
route_requires_technique

---

# Modelo Hashira

{
  "_key": "water_hashira",
  "name": "Giyu Tomioka",
  "title": "Water Hashira",
  "element": "Water",
  "difficulty": 7,
  "image": "giyu.png",
  "description": "La calma antes del corte."
}

---

# Flujo Selección Pilar

1. Usuario selecciona hashira
2. Se consulta estilos asociados
3. Se extraen técnicas requeridas
4. Se crea hunter_route personalizada
5. Se inicializa progreso