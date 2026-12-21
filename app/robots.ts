import type { MetadataRoute } from "next";
import { URL_SITIO } from "@/infrastructure/seo/configuracionSitio";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            // /olivia-gracias no va aquí: la saca de Google su propio noindex, y
            // si se bloqueara aquí Google no podría entrar a leerlo.
            disallow: ["/api/"],
        },
        sitemap: `${URL_SITIO}/sitemap.xml`,
    };
}
