# 🧠 Agent Execution Strategy
Breathing Style Encyclopedia

Objetivo:
Permitir ejecutar el desarrollo por módulos en múltiples chats sin perder coherencia ni gastar tokens innecesarios.

---

# PRINCIPIO CLAVE

El agente NO necesita todo el contexto siempre.

Se trabaja por capas independientes:

1. Backend primero
2. Luego Graph
3. Luego Frontend
4. Luego AI
5. Luego integración

Nunca cargar todos los .md en un mismo chat.

---

# ORDEN DE EJECUCIÓN RECOMENDADO

FASE 1 → Infraestructura
FASE 2 → Dominio y Graph
FASE 3 → Backend APIs
FASE 4 → Frontend UI
FASE 5 → AI
FASE 6 → Integración final

---

# 📂 EJECUCIÓN POR ARCHIVO

---

## 1️⃣ 02_BACKEND_ARCHITECTURE.md

📌 Abrir chat nuevo.

Indicar al agente:

"Usa únicamente este documento como fuente de verdad. 
Genera el boilerplate base en SailsJS con las colecciones definidas.
No agregues features no especificadas."

🎯 Output esperado:
- Estructura de proyecto
- Model definitions
- Configuración ArangoDB
- Conexión DB

❌ No pedir:
- Lógica AI
- Frontend
- Visuales

Cerrar chat cuando termine.

---

## 2️⃣ 03_GRAPH_MODEL.md

📌 Nuevo chat.

Indicar:

"Usa este documento como especificación exclusiva.
Genera:
- Script AQL de creación de colecciones
- Edge definitions
- Queries base optimizadas"

🎯 Output:
- Script ejecutable en Arango
- Índices recomendados
- Ejemplo de inserción seed

No cargar backend spec aquí.

---

## 3️⃣ 05_FEATURE_HUNTER_ROUTE.md

📌 Nuevo chat.

Indicar:

"Extiende el backend ya creado.
Genera únicamente:
- Endpoint POST /hunter-route
- Servicio que construye subgrafo
- Lógica de cálculo dificultad"

No volver a definir modelos.
No redefinir colecciones.

---

## 4️⃣ 04_FRONTEND_ARCHITECTURE.md

📌 Nuevo chat.

Indicar:

"Genera estructura base Gatsby.
No conectes aún con backend.
Mockea datos."

🎯 Output:
- Estructura carpetas
- Componentes base
- Layout Ukiyo-e
- Selector Hashira visual

No incluir lógica AI.

---

## 5️⃣ 07_HASHIRA_SELECTOR_UI.md

📌 Nuevo chat.

Indicar:

"Extiende frontend existente.
Implementa:
- Selector circular
- Transición abanico
- Evento onSelect que llama endpoint"

No regenerar proyecto completo.

---

## 6️⃣ 06_AI_AGENT_SPEC.md

📌 Nuevo chat.

Indicar:

"Genera:
- Prompt templates optimizados
- Servicio backend AI wrapper
- Sistema de logs poetic_logs"

No regenerar rutas.
No tocar frontend.

---

## 7️⃣ Integración Final

📌 Nuevo chat.

Cargar SOLO:
- Endpoints ya creados
- Estructura rutas
- Ejemplo de respuesta API

Indicar:

"Conecta frontend con backend.
No reestructures arquitectura.
Solo integración."

---

# 🧩 Estrategia Multi-Chat

Cada chat debe comenzar con:

"Contexto aislado.
Este documento es la única fuente de verdad.
No asumas información externa."

---

# 🪓 Cómo Reducir Tokens

1. No repetir specs ya ejecutadas.
2. No pedir explicaciones largas.
3. Pedir código directo cuando sea necesario.
4. Evitar frases como:
   - "Explícame"
   - "Reestructura todo"
   - "Dame el proyecto completo otra vez"

---

# 🔐 Regla de Oro

El agente construye.
se debe preguntar lo necesario para orquestar cambios o indicar lo requerido

Nunca pedir:
"Combina todos los .md y genera todo el proyecto."

Eso explota contexto y tokens.

---

# 🧭 Flujo Ideal Real

Chat 1 → Infraestructura
Chat 2 → Graph
Chat 3 → API
Chat 4 → UI Base
Chat 5 → UI Selector
Chat 6 → AI
Chat 7 → Integración

Cada uno aislado.

---

# 🚀 Resultado

Desarrollo modular.
Control total.
Sin desgaste de contexto.
Escalable.