import { URL_SITIO } from '@/infrastructure/seo/configuracionSitio';
import { ID_ORGANIZACION } from '@/infrastructure/seo/datosEstructurados';
import { EQUIPOS } from './secciones/equipos/equipos.data';

/*
 * Datos estructurados del home: los tres equipos como servicios de la
 * empresa, con su frase, a quién va dirigido y su precio de entrada. Salen
 * de los mismos datos que la sección de equipos, así que no se desfasan.
 */
export const DATOS_ESTRUCTURADOS_EQUIPOS = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Equipos de agentes de IA de Escalania',
    itemListElement: EQUIPOS.map((equipo, indice) => ({
        '@type': 'ListItem',
        position: indice + 1,
        item: {
            '@type': 'Service',
            name: equipo.nombre,
            description: equipo.queHace,
            slogan: equipo.promesa,
            audience: { '@type': 'Audience', audienceType: equipo.paraQuien },
            url: `${URL_SITIO}${equipo.href}`,
            provider: { '@id': ID_ORGANIZACION },
            areaServed: 'PE',
            offers: {
                '@type': 'Offer',
                priceSpecification: {
                    '@type': 'PriceSpecification',
                    minPrice: Number(equipo.precio.replace(/\D/g, '')),
                    priceCurrency: 'USD',
                },
            },
        },
    })),
};
