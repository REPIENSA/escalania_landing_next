import type { Metadata } from 'next';
import { URL_SITIO } from '@/infrastructure/seo/configuracionSitio';
import { ID_ORGANIZACION } from '@/infrastructure/seo/datosEstructurados';
import { PORTADA_ESTRELLAS } from './secciones/portada/portada.data';
import { LISTA_PLANES } from './secciones/planes/planes.data';

/*
 * SEO de 5 Estrellas: metadatos, canónica propia y el servicio con sus
 * tramos de precio como datos estructurados. Palabra clave principal:
 * "reseñas en Google para restaurantes". Los precios salen de los mismos
 * datos que la sección de precios, así que no se desfasan.
 */

const RUTA = '/restaurantes';
const TITULO = '5 Estrellas | Escalania: más reseñas en Google para tu restaurante';
const DESCRIPCION =
    'Agentes de IA consiguen más reseñas en Google para tu restaurante, responden todas en menos de 30 minutos y avisan a tu gerente por WhatsApp si entra una mala.';

export const METADATOS_ESTRELLAS: Metadata = {
    title: TITULO,
    description: DESCRIPCION,
    alternates: { canonical: RUTA },
};

/** "US$49,50" a 49.5. */
const aNumero = (precio: string) => Number(precio.replace(/[^\d,]/g, '').replace(',', '.'));

/** Datos estructurados: el servicio, quién lo da (la empresa del layout) y sus cuatro tramos mensuales. */
export const DATOS_ESTRUCTURADOS_ESTRELLAS = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL_SITIO}${RUTA}#servicio`,
    name: PORTADA_ESTRELLAS.producto,
    serviceType: 'Gestión de reseñas en Google para restaurantes con inteligencia artificial',
    description: DESCRIPCION,
    url: `${URL_SITIO}${RUTA}`,
    inLanguage: 'es',
    provider: { '@id': ID_ORGANIZACION },
    areaServed: 'PE',
    audience: { '@type': 'BusinessAudience', name: 'Restaurantes' },
    offers: LISTA_PLANES.map((plan) => ({
        '@type': 'Offer',
        name: `${plan.locales} ${plan.etiquetaLocales}`,
        price: aNumero(plan.precio),
        priceCurrency: 'USD',
        priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: aNumero(plan.precio),
            priceCurrency: 'USD',
            // Desde 2 locales, el precio es por local.
            unitText: plan.periodo.replace(/^al /, ''),
        },
    })),
};
