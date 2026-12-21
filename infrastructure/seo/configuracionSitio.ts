// infrastructure/seo/configuracionSitio.ts

/**
 * URL pública del sitio. La usan el sitemap, el robots.txt y las imágenes de
 * Open Graph, que necesitan URLs absolutas.
 */
export const URL_SITIO =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://escalania.com";

/**
 * Rutas públicas que deben aparecer en el sitemap, con la fecha en que cambió
 * su contenido por última vez. Agrega aquí cada landing nueva y, cuando
 * cambies una página, actualiza su fecha: Google deja de creerle al sitemap
 * si la fecha cambia sin que cambie la página.
 */
export const RUTAS_PUBLICAS = [
    { ruta: "/", actualizada: "2026-12-21" },
    { ruta: "/nosotros", actualizada: "2026-12-21" },
    { ruta: "/reels", actualizada: "2026-12-21" },
    { ruta: "/caza-clientes", actualizada: "2026-12-21" },
    { ruta: "/restaurantes", actualizada: "2026-12-21" },
    { ruta: "/agentes", actualizada: "2026-12-21" },
    { ruta: "/agenda", actualizada: "2026-12-21" },
] as const;

/**
 * Datos de contacto de la empresa. Los usan el pie de página y la ficha de
 * Escalania para Google, para que ambos digan siempre lo mismo.
 * Los números van sin espacios ni signos.
 */
export const CONTACTO_EMPRESA = {
    telefono: '51934690932',
    telefonoVisible: '+51 934 690 932',
    /** El mismo que usa la página de agenda. */
    whatsapp: '51983059861',
    correo: 'hola@escalania.com',
} as const;
