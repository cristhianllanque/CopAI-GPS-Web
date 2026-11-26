# Sitio Web Comercial — Industrias CopAI GPS (`gps.industriascopai.com`)

Este proyecto contiene el sitio web comercial y catálogo público de **Industrias CopAI GPS**, desarrollado de forma completamente independiente del sistema de monitoreo principal (`backend/` y `frontend/`) para ser desplegado gratuitamente en **Cloudflare Pages** bajo el subdominio **`gps.industriascopai.com`**.

---

## 1. Cómo editar precios, planes o teléfonos en el futuro

Todos los precios, planes, categorías de vehículos, número de WhatsApp y preguntas frecuentes están centralizados en un único archivo:

- [`src/config/catalogConfig.js`](file:///d:/Teltonika/sitio-web-copai/src/config/catalogConfig.js)

Si deseas cambiar un precio (por ejemplo, una oferta o ajuste de tarifa), solo debes modificar los números en `PRICING_PLANS` dentro de `src/config/catalogConfig.js` y tanto las tarjetas de planes como la **Calculadora Comercial Interactiva** y los mensajes de **WhatsApp** se actualizarán automáticamente.

---

## 2. Comandos locales de desarrollo y compilación

Desde una terminal ubicada en `d:\Teltonika\sitio-web-copai`:

```bash
# Instalar dependencias
npm install

# Iniciar servidor local de vista previa (http://localhost:5173)
npm run dev

# Generar carpeta estática de producción (dist/)
npm run build
```

---

## 3. Despliegue en Cloudflare Pages (`gps.industriascopai.com`)

### Opción A: Subida Directa de la carpeta `dist/` (Sin configurar repositorio extra)
1. Ejecuta `npm run build` dentro de `d:\Teltonika\sitio-web-copai`. Esto genera la carpeta lista para producción `d:\Teltonika\sitio-web-copai\dist`.
2. Entra a tu panel de **Cloudflare** → **Workers & Pages** → **Create** → pestaña **Pages** → **Upload assets**.
3. Asigna el nombre del proyecto: `copai-gps-comercial` y arrastra la carpeta **`dist`**.
4. Una vez publicado, ve a la pestaña **Custom domains** del proyecto en Cloudflare Pages y agrega:
   - **`gps.industriascopai.com`**
5. Cloudflare configurará automáticamente el registro DNS `CNAME` y el certificado SSL HTTPS sin afectar tu servidor VPS principal (`industriascopai.com`).

### Opción B: Despliegue continuo desde GitHub
1. Si subes esta carpeta a un repositorio en GitHub (o conectas el monorepo indicando como **Root directory**: `sitio-web-copai`):
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
2. Agrega el dominio personalizado **`gps.industriascopai.com`** en **Custom domains**.
