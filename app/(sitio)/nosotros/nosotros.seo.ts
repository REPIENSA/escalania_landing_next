import type { Metadata } from 'next';
import { URL_SITIO } from '@/infrastructure/seo/configuracionSitio';
import { ID_ORGANIZACION } from '@/infrastructure/seo/datosEstructurados';

/*
 * SEO de Nosotros. Su búsqueda principal es "empresa de software en Perú";
 * "agentes de IA en Perú" va como secundaria, porque es la principal de la Home.
 */

const RUTA = '/nosotros';
const TITULO = 'Escalania: empresa de software y agentes de IA en Perú';
const DESCRIPCION =
    'Somos una empresa de software en Perú con más de 15 años de experiencia. Hoy creamos agentes de IA y oficinas virtuales para tu negocio.';

export const METADATOS_NOSOTROS: Metadata = {
    title: TITULO,
    description: DESCRIPCION,
    alternates: { canonical: RUTA },
};

/** Datos estructurados: la página "quiénes somos" de la empresa, que está declarada en el layout. */
export const DATOS_ESTRUCTURADOS_NOSOTROS = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${URL_SITIO}${RUTA}`,
    name: TITULO,
    description: DESCRIPCION,
    inLanguage: 'es',
    about: { '@id': ID_ORGANIZACION },
};
