# Arquitectura del Proyecto, Esquema y Catálogo de Assets

## 1. Fuente de datos y sincronización con Neon

* Fallback local: `src/data/defaultAdventDays.js`
* Lectura en servidor (`src/lib/adventServer.js`): `getAllAdventDays()` y `getAdventDayByNumber()` consultan primero `SELECT ... FROM advent_days` en Neon PostgreSQL.
* **Regla crítica:** Si `advent_days` tiene registros en Neon, **actualizar solo `defaultAdventDays.js` no cambiará lo que ve Ninoska en producción**. Hay que actualizar también las filas `16..19` en `advent_days` (o vaciar/sincronizar desde script).

## 2. Estructura soportada por `src/pages/dia/[day].astro`

```js
{
  day_number: 16,
  title: "Título visible también en la portada",
  subtitle: "Subtítulo sutil",
  type: "photo" | "music" | "quote" | "letter" | "list" | "meme" | "visual" | "question",
  content: "Texto principal con saltos \n\n",
  image_url: "/images/honey/...jpg" | null,
  extra_data: {
    caption: "Pie de foto",
    polaroid: true,            // Marco Polaroid con fuente manuscrita Caveat
    author: "Firma opcional",
    dedication: "Texto secundario solo si type === 'quote'",
    seal: "N" | "🌷",          // Sello circular vino/dorado
    song_title: "Título — Artista",
    youtube_url: "https://www.youtube.com/watch?v=...",
    note_title: "Encabezado de tarjeta dorada",
    note_text: "Invitación a la experiencia",
    note_url: "/ruta-nueva",
    note_cta: "Texto del botón",
    preview_code: "Palabra",   // Oculta título en portada y censura parte del texto hasta la fecha real
    visible_excerpt: "..."
  },
  question_prompt: "Pregunta obligatoria para desbloquear el siguiente día"
}
```

## 3. Reglas para nuevas páginas interactivas (`src/pages/*.astro`)

* Usar `<Layout title="..." hideFooter={true}>` + `<PasswordModal />` + contenedor con clase `requires-calendar-auth`.
* Botón superior de retorno único: `← Volver al Día N` apuntando a `/dia/N`.
* Paleta Tailwind existente en `tailwind.config.mjs`: `cream` (`50..300`), `rosepastel` (`50..500`), `vino` (`700..900`), `dorado` (`300..600`), sombras `shadow-romantic` / `shadow-romantic-hover`, fuentes `font-serif`, `font-sans`, `font-handwriting`.
* `src/styles/global.css` ya incluye utilidades para tarjetas 3D flip (`.perspective-1000`, `.transform-style-3d`, `.backface-hidden`, `.rotate-y-180`) listas para usar sin dependencias extra.
* Si se renderizan fotos, usar siempre `object-contain` para no recortar rostros.

## 4. Inventario de temas/canciones ya usados (Días 1–15)

* **Día 2:** *Solo Amigos — Piter-G*
* **Día 7:** *Afecto Rebote — Piter-G* + enlace externo `https://ninoska.vercel.app`
* **Día 9:** Rubén Darío (*«Amo, amas»*) + `/flores` (rosa SVG)
* **Día 10:** Código `"Ani"` + carta de paz y valentía
* **Día 11:** `/hogar` (8 fotos del cumpleaños + *A mi lado — Cyclo, Zarcort y Piter-G*)
* **Día 12:** `/universo` (galaxia 3D + Tierra + Ani)
* **Día 13:** `/vales` (raspa y gana con WhatsApp)
* **Día 14:** *Nadie como tú — Zarcort, Cyclo y Piter-G*
* **Día 15:** `/sobre` (carta futuro + 3 deseos en `advent_wishes`)

## 5. Catálogo curado de fotos en `public/images/honey/`

### Fotos limpias disponibles para asignar/revisar (16–19 y 20–24)
* `/images/honey/IMG_20261010_172127.jpg` *(actualmente en Día 16)* — Beso en la mejilla al atardecer con cielo amplio y un ave volando. Muy serena y romántica.
* `/images/honey/IMG_20261010_172204.jpg` *(actualmente en Día 19)* — Ambos sonriendo juntos al atardecer.
* `/images/honey/IMG_20261010_172234.jpg` *(sin usar)* — Beso al atardecer con su mano sosteniendo tu barbilla. Íntima y muy cálida.
* `/images/honey/IMG_20261010_172224.jpg` *(sin usar)* — Cabeza con cabeza al atardecer, mirada tranquila.
* `/images/honey/IMG_20261017_190343_988.jpg` *(sin usar)* — Selfie cercano juntos de noche, chaqueta de mezclilla y collar de cerezas.
* `/images/honey/IMG_20261025_024130.jpg` *(sin usar)* — Foto espontánea de madrugada (02:41 AM) tapándose la cara. Útil solo si el día trata de esfuerzo/madrugadas sin mencionar anécdotas textuales.
* `/images/honey/IMG_20260924_174712.jpg` *(sin usar)* — Sonriendo juntos bajo palmeras.
* `/images/honey/c8fb1a88d0a24ed7ab3f89d554cc50de.webp` *(sin usar)* — Selfie dulce de ella con camiseta celeste de osito.
* `/images/honey/9ee3ca855f934ec6b2b8a168d0519dec.webp` *(sin usar)* — Selfie juguetón con sticker de fantasmita.

### Fotos a EVITAR en días nuevos
* Ya usadas en Días 1–15: `IMG-20260909-WA0050.jpg` (1), `89e28ed9...webp` (2), `IMG-20260927-WA0075.jpg` (3), `IMG-20260930-WA0075.jpg` (4), `IMG_20260924_170008.jpg` (6), `IMG_20260924_174530.jpg` (7), `IMG_20260924_174531_1.jpg` (8), `IMG_20260924_174619.jpg` (9), `IMG_20260924_174620.jpg` (10), `IMG_20260924_174701.jpg` (11), `IMG_20260924_174711.jpg` (12), `IMG-20261017-WA0095.jpg` (13), `IMG_20261010_172020.jpg` (14), `IMG-20261104-WA0057.jpg` (15).
* Reservadas actualmente en 20–24 (revisar al trabajar ese bloque): `172223.jpg` (20), `172231.jpg` (21), `185956.jpg` (22), `190246.jpg` (23), `190357_286.jpg` (24).
* Recortes muy cerrados o duplicados quitados previamente: `IMG_20261010_172144.jpg`, `IMG_20261010_172147.jpg`, `IMG_20261010_172226.jpg`, `IMG_20261010_172235.jpg`, `IMG_20261017_190401_058.jpg`.
