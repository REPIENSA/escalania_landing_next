import type { Metadata } from 'next';
import { URL_SITIO } from '@/infrastructure/seo/configuracionSitio';
import { ID_ORGANIZACION } from '@/infrastructure/seo/datosEstructurados';
import { PORTADA_REELS } from './secciones/portada/portada.data';
import { LISTA_PLANES } from './secciones/planes/planes.data';

/*
 * SEO de Fábrica de Reels. Su búsqueda principal es "reels con IA para
 * negocios" (Paul, 21 dic). Metadatos, canónica propia y el servicio con sus
 * planes como datos estructurados. Los planes salen de los mismos datos que
 * la sección de precios, así que no se desfasan.
 */

const RUTA = '/reels';
const TITULO = 'Fábrica de Reels: reels con IA para tu negocio | Escalania';
const DESCRIPCION =
    'Un equipo de agentes de IA escribe, produce y publica reels todos los días en tu Instagram y tu TikTok, con tu voz y tu marca. Tú solo revisas, si quieres.';

export const METADATOS_REELS: Metadata = {
    title: TITULO,
    description: DESCRIPCION,
    alternates: { canonical: RUTA },
};

/** Solo los planes con precio fijo; el personalizado se arma en la demo. */
const PLANES_CON_PRECIO = LISTA_PLANES.filter((plan) => /\d/.test(plan.precio));

/** Datos estructurados: el servicio, quién lo da (la empresa del layout) y sus planes mensuales. */
export const DATOS_ESTRUCTURADOS_REELS = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL_SITIO}${RUTA}#servicio`,
    name: PORTADA_REELS.producto,
    serviceType: 'Creación y publicación de reels con inteligencia artificial',
    description: DESCRIPCION,
    url: `${URL_SITIO}${RUTA}`,
    inLanguage: 'es',
    provider: { '@id': ID_ORGANIZACION },
    areaServed: 'PE',
    offers: PLANES_CON_PRECIO.map((plan) => ({
        '@type': 'Offer',
        name: `${plan.reelsAlDia} reels al día`,
        price: Number(plan.precio.replace(/\D/g, '')),
        priceCurrency: 'USD',
        priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: Number(plan.precio.replace(/\D/g, '')),
            priceCurrency: 'USD',
            unitText: 'mes',
        },
    })),
};
