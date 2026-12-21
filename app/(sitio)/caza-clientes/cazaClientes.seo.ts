import type { Metadata } from 'next';
import { URL_SITIO } from '@/infrastructure/seo/configuracionSitio';
import { ID_ORGANIZACION } from '@/infrastructure/seo/datosEstructurados';
import { PORTADA_CAZADOR } from './secciones/portada/portada.data';
import { LISTA_PLANES } from './secciones/planes/planes.data';

/*
 * SEO de Caza Clientes, con el patrón de Reels y 5 Estrellas: metadatos,
 * canónica propia y el servicio con su plan de precio fijo como datos
 * estructurados. Palabra clave principal: "cómo conseguir nuevos clientes
 * para mi negocio" (Paul, 21 dic). El plan sale de los mismos datos que la
 * sección de precios, así que no se desfasa.
 */

const RUTA = '/caza-clientes';
const TITULO = 'Caza Clientes: consigue nuevos clientes para tu negocio | Escalania';
const DESCRIPCION =
    'Cómo conseguir nuevos clientes para tu negocio: agentes de IA investigan a las empresas que quieres y les escriben un correo personal desde tu casilla.';

export const METADATOS_CAZA_CLIENTES: Metadata = {
    title: TITULO,
    description: DESCRIPCION,
    alternates: { canonical: RUTA },
};

/** Solo los planes con precio fijo; el que se arma a medida queda para la demo. */
const PLANES_CON_PRECIO = LISTA_PLANES.filter((plan) => /\d/.test(plan.precio));

/** Datos estructurados: el servicio, quién lo da (la empresa del layout) y su plan mensual. */
export const DATOS_ESTRUCTURADOS_CAZA_CLIENTES = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${URL_SITIO}${RUTA}#servicio`,
    name: PORTADA_CAZADOR.producto,
    serviceType: 'Prospección de clientes por correo con inteligencia artificial',
    description: DESCRIPCION,
    url: `${URL_SITIO}${RUTA}`,
    inLanguage: 'es',
    provider: { '@id': ID_ORGANIZACION },
    areaServed: 'PE',
    audience: { '@type': 'BusinessAudience', name: 'Empresas que venden a otras empresas' },
    offers: PLANES_CON_PRECIO.map((plan) => ({
        '@type': 'Offer',
        name: `${plan.casillas} ${plan.etiquetaCasillas}`,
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
