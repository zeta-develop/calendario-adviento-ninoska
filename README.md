# 🎄 Calendario de Adviento Digital Romántico • Ninoska 2026

Una experiencia interactiva web de 24 días con estética de scrapbook navideño, respetuosa y elegante, construida con **Astro 5**, **Tailwind CSS** y conectada a **Neon PostgreSQL** para recopilar en tiempo real las respuestas de las ventanitas.

---

## 🌟 Características

1. **Diseño Visual Romántico & Navideño:**
   - Paleta: Rosa pastel, crema, blanco cálido, detalles color vino y dorado sutil.
   - Nieve en vivo con canvas optimizado a 60 fps (sin recalentar móviles).
   - Música ambiental navideña suave en piano con botón de activación/silencio.
   - Contador dinámico hacia Navidad.

2. **24 Ventanitas Interactivas:**
   - Desbloqueo progresivo por fecha local (del 1 al 24 de diciembre).
   - **Modo Demostración integrado** en la portada para probar cualquier tarjeta en cualquier fecha.
   - Efecto de confeti y animaciones suaves al abrir cada día.
   - Integración de fotos reales de Poneloya y recuerdos del repositorio `carta-amor-ninoska`.

3. **Interacción & Conexión con Neon PostgreSQL:**
   - Cada día incluye una **pregunta especial** para conocerse mejor.
   - Las respuestas que ella escribe se guardan automáticamente en tu base de datos de Neon.
   - Persistencia secundaria en `localStorage` por si no tiene conexión a internet inmediata.

4. **Panel de Administración Privado (`/admin`):**
   - Muestra en tiempo real todas las respuestas recibidas.
   - Permite marcar respuestas como leídas/no leídas o destacarlas con estrella (⭐).
   - Métricas y estado de conexión en vivo.

---

## 🚀 Despliegue Paso a Paso (Gratis)

### Opción 1: Despliegue en Vercel (Recomendado con 1 clic)

1. Sube este repositorio a tu cuenta de **GitHub**.
2. Entra a [Vercel](https://vercel.com) e importa tu repositorio.
3. En la sección **Environment Variables**, agrega tu base de datos de Neon:
   - `DATABASE_URL`: `postgresql://neondb_owner:npg_hH6D9EljzIvs@ep-square-union-bhpddi2e-pooler.c-10.eu-central-1.aws.neon.tech/neondb?sslmode=require`
   - `ADMIN_PASSWORD`: `ninoska_navidad`
4. En Vercel, el adapter `@astrojs/node` o `@astrojs/vercel` se detecta automáticamente.
5. Haz clic en **Deploy** y obtendrás tu enlace oficial tipo:
   `https://calendario-ninoska.vercel.app`
6. ¡Listo! Puedes enviarle ese enlace directo por WhatsApp.

---

## 🔐 Acceso al Administrador

Para ver lo que responde Ninoska:
- Entra a `https://tu-dominio.com/admin`
- Verás cada mensaje organizado cronológicamente con su día correspondiente.
