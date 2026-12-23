import type { Metadata } from 'next';
import { URL_SITIO } from '@/infrastructure/seo/configuracionSitio';
import { ID_ORGANIZACION } from '@/infrastructure/seo/datosEstructurados';

/*
 * SEO de Agenda una demo. Es la página de contacto del sitio: se busca por la
 * marca ("Escalania demo", "contacto Escalania"), no por una palabra clave
 * propia, para no competir con las páginas de cada equipo. La canónica sin
 * parámetros junta en una sola URL las variantes `?mensaje=` que enlazan los
 * botones de demo.
 */

const RUTA = '/agenda';
const TITULO = 'Agenda una demo | Escalania';
const DESCRIPCION =
    'Agenda una demo de 20 minutos. Déjanos tu nombre, correo, WhatsApp y empresa, y te escribimos para coordinar el día y la hora.';

export const METADATOS_AGENDA: Metadata = {
    title: TITULO,
    description: DESCRIPCION,
    alternates: { canonical: RUTA },
};

/** Datos estructurados: la página de contacto de la empresa, que está declarada en el layout. */
export const DATOS_ESTRUCTURADOS_AGENDA = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${URL_SITIO}${RUTA}`,
    name: TITULO,
    description: DESCRIPCION,
    inLanguage: 'es',
    about: { '@id': ID_ORGANIZACION },
};
