---
name: calendario-adviento-voz
description: >-
  Use this skill when designing, writing, reviewing, or implementing days (such as
  days 16-19 or 20-24) and interactive pages for the Calendario de Adviento de
  Ninoska project, matching Zeta's authentic affectionate writing voice without
  repeating or explicitly referencing past chat conversations.
---

# Calendario de Adviento — Voz Real, Diseño y Producción

Guía operativa para diseñar y construir los días restantes del calendario (16–19 y 20–24) manteniendo la voz genuina del autor, una curva emocional cuidada y coherencia técnica con Astro 5 y Neon PostgreSQL.

## Principios irrenunciables

1. **Voz propia, nunca genérica:** Escribe con ternura sencilla, directa y honesta —como alguien que quiere bonito de frente—, nunca como frase de tarjeta comercial ni poesía rebuscada. Revisa [estilo-y-reglas.md](./references/estilo-y-reglas.md) antes de redactar cualquier día.
2. **Cero repetición ni referencias explícitas al chat:** Prohibido citar mensajes anteriores, recordar fechas de conversaciones, mencionar apodos/chistes ya usados en días previos o nombrar terceras personas. Cada día se sostiene por sí mismo como algo nuevo, lindo y con sentimientos.
3. **Curva emocional equilibrada:** Combina días directos íntimos en `/dia/[day]` con 1 o 2 mini-experiencias ligeras e interactivas (visuales/simbólicas, sin formularios largos).
4. **Coherencia visual y de datos:** Consulta [arquitectura-y-assets.md](./references/arquitectura-y-assets.md) para elegir fotos curadas sin recortes de rostro, aprovechar `extra_data` nativo y sincronizar Neon `advent_days`.

## Flujo de trabajo para redactar o implementar días

1. **Auditar el tramo previo:** Lee `src/data/defaultAdventDays.js` para verificar qué temas, canciones, fotos y tipos (`photo`, `music`, `quote`, `letter`, `list`) se usaron justo antes y evitar repeticiones.
2. **Definir el arco del bloque (ej. 16–19):**
   - **Inicio del bloque:** tono tierno, cálido y reconfortante (paz, presencia, sonrisa tranquila).
   - **Centro del bloque:** frescura, complicidad o detalle musical/interactivo ligero (sin saturar).
   - **Cierre del bloque:** sentimientos más hondos y dulces, preparando la transición hacia la siguiente etapa sin presionar.
3. **Redactar cada día en la voz real:**
   - Ajusta `title`, `subtitle`, `type`, `content`, `image_url`, `extra_data` y `question_prompt`.
   - Mantén `title` atractivo pero sin spoilers porque `src/components/CalendarGrid.astro` lo muestra en la portada salvo que exista `preview_code`.
   - Formula `question_prompt` como una sola pregunta íntima pero ligera (fácil de responder con el corazón y sin sensación de examen).
4. **Diseñar mini-experiencia interactiva (si el día lleva `note_url`):**
   - Crea la página en `src/pages/<ruta>.astro` envolviendo el contenido en `<PasswordModal />` + `.requires-calendar-auth`, respetando la paleta (`cream`, `rosepastel`, `vino`, `dorado`), tipografías (`Cormorant Garamond`, `Plus Jakarta Sans`, `Caveat`) y el botón superior `← Volver al Día N`.
   - Evita formularios largos si ya hubo uno reciente (como `/sobre` en el Día 15). Prioriza gestos táctiles, revelaciones suaves o música.
   - Si integras una canción de YouTube, usa una URL real verificada por el usuario o ya presente en el proyecto; nunca inventes IDs de video.
5. **Validar e implementar:**
   - Verifica sintaxis/build (`npx astro check` o `npm run build` si aplica) y confirma que ninguna ruta en `image_url` esté duplicada ni recortada.
   - Recuerda verificar si la tabla `advent_days` en Neon tiene filas cargadas: `src/lib/adventServer.js` prioriza Neon sobre `src/data/defaultAdventDays.js`.
