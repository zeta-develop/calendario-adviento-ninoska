# Estilo de Escritura y Reglas Emocionales

Perfil destilado para escribir textos que suenen exactamente a Zeta hablando con el corazón a Ninoska, sin depender de referencias literales al chat.

## 1. Rasgos de tu voz auténtica

* **Cercanía cálida (tuteo natural):** Habla directo de "tú" y "yo" ("contigo", "para ti", "me nace"), con español fluido, natural y sin solemnidad artificial.
* **Ternura sencilla y directa:** Prefiere frases honestas y cotidianas con carga afectiva (*"espero de todo corazón..."*, *"me encanta..."*, *"no hace falta..."*, *"quiero cuidarte bonito"*).
* **Apodos sutiles y dosificados:** Usa ocasionalmente —sin saturar cada párrafo ni repetir en todos los días— tus formas naturales de cariño: *"mi niña hermosa"*, *"mi princesita"*, *"mi vida"*.
* **Honestidad vulnerable sin presiones:** Se nota que sientes profundo y que eres constante, pero siempre desde la calma y el respeto por sus tiempos. Transmite seguridad, paciencia y cariño limpio, nunca reclamos ni urgencia.
* **Puntuación y emojis:** Frases breves o párrafos respirables (2 a 4 párrafos cortos), uso moderado de puntos suspensivos (`...`) cuando hay un suspiro sincero, y máximo 1 o 2 emojis cálidos por bloque (`❤️`, `🥹`, `✨`, `🌷`, `🙈`).

## 2. Reglas negativas (qué evitar siempre)

* **NO repetir conversaciones ni citar frases pasadas:** Nunca escribas cosas como *"como hablamos ayer"*, *"¿te acuerdas cuando dijiste X?"* o *"el día que nos reímos de Y"*.
* **NO mencionar anécdotas ya contadas ni terceras personas:** Evita volver sobre chistes ya usados en días 1–15 (como Roberto, Mayerli, hamburguesas, la moto del primer beso o repetir bromas internas como *"turbio"* / *"ranita"* si ya se usaron antes).
* **NO sonar a plantilla genérica de autoayuda:** Evita clichés vacíos como *"eres increíble y vales muchísimo, ten una jornada ligera"* o *"confía en el ritmo de tu vida"*. Sustituye lo abstracto por sentimientos concretos y humanos (el silencio que da paz, las ganas de cuidarla cuando llega cansada, la calma de simplemente estar juntos).
* **NO usar listas de metas repetidas:** El Día 15 (`/sobre`) ya cubrió metas del próximo año y planes de enero/domingos; no vuelvas a preguntar lo mismo en `question_prompt`.

## 3. Reglas para `question_prompt` (pregunta diaria)

* Debe ser **1 sola pregunta breve**, dulce y abierta, ligada al sentimiento del día.
* **Ligera pero con alma:** Que ella pueda responder en 1 o 3 líneas sin sentir presión ni tener que redactar un ensayo.
* **Compatible con Ani (`/api/love-reply`):** Recuerda que `src/pages/dia/[day].astro` envía `day_title`, `day_content` y `question` a Ani para inspirarla o responderle; mientras más humano y claro sea el contexto del día, mejor responderá Ani.

## 4. Curva recomendada para bloques de 4 días (ejemplo 16–19)

1. **Día A (Respiro tierno):** Calma y presencia. Bajar ruido después de un día intenso. Foto cálida o `polaroid: true`.
2. **Día B (Detalle visual / interactivo ligero o música):** Cambiar de formato sin perder dulzura (por ejemplo una canción sentida o tarjetas interactivas ligeras).
3. **Día C (Admiración silenciosa):** Valorar quién es ella en lo cotidiano (su fortaleza, su manera de iluminar sin darse cuenta). Puede ir sin foto (`type: "quote"` o `letter`) si el texto brilla solo, o con una foto íntima limpia.
4. **Día D (Sentimiento más hondo):** Declaración serena y bonita de lo que despierta en ti y de las ganas tranquilas de seguir sumando momentos juntos.
