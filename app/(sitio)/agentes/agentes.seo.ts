import type { Metadata } from 'next';
import { URL_SITIO } from '@/infrastructure/seo/configuracionSitio';
import { ID_ORGANIZACION } from '@/infrastructure/seo/datosEstructurados';
import { EQUIPOS_DE_AGENTES } from './secciones/equipos/equipos.data';

/*
 * SEO de Nuestros agentes: metadatos, canónica propia y la página como
 * colección de los tres equipos, cada uno apuntando a su página. Sale de los
 * mismos datos que las secciones, así que no se desfasa. Palabra clave
 * principal: "agentes de inteligencia artificial para mi negocio" (Paul,
 * 21 dic); "agentes de IA en Perú" queda para el Home.
 */

const RUTA = '/agentes';
const TITULO = 'Agentes de inteligencia artificial para tu negocio | Escalania';
const DESCRIPCION =
    'Conoce a los ocho agentes de inteligencia artificial para tu negocio: quién es cada uno y qué domina. Guion, edición, redes, ventas por correo y reseñas.';

export const METADATOS_AGENTES: Metadata = {
    title: TITULO,
    description: DESCRIPCION,
    alternates: { canonical: RUTA },
};

/** Datos estructurados: una página que reúne los equipos de la empresa declarada en el layout. */
export const DATOS_ESTRUCTURADOS_AGENTES = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: `${URL_SITIO}${RUTA}`,
    name: TITULO,
    description: DESCRIPCION,
    inLanguage: 'es',
    about: { '@id': ID_ORGANIZACION },
    mainEntity: {
        '@type': 'ItemList',
        itemListElement: EQUIPOS_DE_AGENTES.map((equipo, indice) => ({
            '@type': 'ListItem',
            position: indice + 1,
            name: equipo.nombre,
            url: `${URL_SITIO}${equipo.href}`,
        })),
    },
};
