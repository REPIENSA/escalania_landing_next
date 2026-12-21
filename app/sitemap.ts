import type { MetadataRoute } from "next";
import { RUTAS_PUBLICAS, URL_SITIO } from "@/infrastructure/seo/configuracionSitio";

export default function sitemap(): MetadataRoute.Sitemap {
    return RUTAS_PUBLICAS.map(({ ruta, actualizada }) => ({
        url: `${URL_SITIO}${ruta === "/" ? "" : ruta}`,
        // La fecha real del último cambio de la página, no la de hoy.
        lastModified: actualizada,
        changeFrequency: "monthly",
        priority: ruta === "/" ? 1 : 0.8,
    }));
}
