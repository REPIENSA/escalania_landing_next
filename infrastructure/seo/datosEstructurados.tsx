import { CONTACTO_EMPRESA, URL_SITIO } from './configuracionSitio';

/*
 * Datos estructurados (JSON-LD) del sitio. La empresa se declara una sola vez,
 * en el layout, y así está en todas las páginas; cada página suma lo suyo y
 * apunta a la empresa por su `@id`. Solo datos reales: las redes se agregan
 * cuando estén confirmadas.
 */

/** Identificador de la empresa dentro de los datos estructurados. */
export const ID_ORGANIZACION = `${URL_SITIO}/#organizacion`;

export const ORGANIZACION = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ID_ORGANIZACION,
    name: 'Escalania',
    url: URL_SITIO,
    logo: `${URL_SITIO}/icon.png`,
    /** Más de 15 años: empezó en 2011. */
    foundingDate: '2011',
    description: 'Empresa de software en Perú con más de 15 años desarrollando software a la medida. Hoy crea agentes de IA para negocios.',
    address: { '@type': 'PostalAddress', addressCountry: 'PE' },
    areaServed: 'PE',
    knowsAbout: ['Desarrollo de software a la medida', 'Aplicativos móviles', 'Agentes de inteligencia artificial'],
    // Los mismos datos que muestra el pie de página.
    telephone: `+${CONTACTO_EMPRESA.telefono}`,
    email: CONTACTO_EMPRESA.correo,
    contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: `+${CONTACTO_EMPRESA.telefono}`,
        email: CONTACTO_EMPRESA.correo,
        areaServed: 'PE',
        availableLanguage: 'es',
    },
    // Pendiente: `sameAs` con los perfiles de Instagram, TikTok y LinkedIn, cuando estén en el pie.
};

/**
 * El sitio web. Google toma de aquí el nombre que muestra sobre cada
 * resultado ("Escalania" en lugar de "escalania.com").
 */
export const SITIO_WEB = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${URL_SITIO}/#sitio`,
    name: 'Escalania',
    url: URL_SITIO,
    inLanguage: 'es',
    publisher: { '@id': ID_ORGANIZACION },
};

/** Escribe unos datos estructurados en la página. `<` va escapado para que el JSON no pueda cerrar la etiqueta. */
export function DatosEstructurados({ datos }: { datos: object }) {
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, '\\u003c') }} />;
}
