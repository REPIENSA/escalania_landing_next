import type { ComponentType } from 'react';
import type { SvgIconProps } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { EQUIPOS_BASE, type IdEquipo } from '@/ui/componentes/equipos/equipos';
import { ITEMS_NAVEGACION } from '@/ui/componentes/TopHeader/navegacion.data';
import { CONTACTO_EMPRESA } from '@/infrastructure/seo/configuracionSitio';
import { IconoTikTok } from './IconoTikTok';

interface Enlace {
    etiqueta: string;
    href: string;
}

/** Columna 1: quiénes somos en una frase. La demo ya está en el header. */
export const MARCA = {
    frase: 'Oficinas de agentes de IA que trabajan todos los días para tu negocio.',
};

/** Columna 2: quiénes somos y los agentes. */
export const NOSOTROS: { titulo: string; enlaces: Enlace[] } = {
    titulo: 'Nosotros',
    enlaces: [
        { etiqueta: 'Quiénes somos', href: '/nosotros' },
        { etiqueta: 'Nuestros agentes', href: '/agentes' },
    ],
};

/** La frase corta de cada equipo, tomada del menú para no escribirla dos veces. */
const DESCRIPCIONES_MENU = ITEMS_NAVEGACION.flatMap((item) => item.subitems ?? []);

/** Columna 3: los tres equipos, con la misma frase que usa el menú. */
export const EQUIPOS = {
    titulo: 'Equipos',
    lista: (Object.keys(EQUIPOS_BASE) as IdEquipo[]).map((id) => ({
        ...EQUIPOS_BASE[id],
        descripcion: DESCRIPCIONES_MENU.find((opcion) => opcion.href === EQUIPOS_BASE[id].href)?.descripcion ?? '',
    })),
};

/** Columna 4: todas las formas de escribirnos o llamarnos. */
export const CONTACTO = {
    titulo: 'Contacto',
    whatsapp: {
        etiqueta: 'Chatea por WhatsApp',
        href: `https://wa.me/${CONTACTO_EMPRESA.whatsapp}?text=${encodeURIComponent('Hola, vengo de la web de Escalania.')}`,
    },
    telefono: { etiqueta: CONTACTO_EMPRESA.telefonoVisible, href: `tel:+${CONTACTO_EMPRESA.telefono}` },
    correo: { etiqueta: CONTACTO_EMPRESA.correo, href: `mailto:${CONTACTO_EMPRESA.correo}` },
};

interface RedSocial {
    nombre: string;
    Icono: ComponentType<SvgIconProps>;
    /** Perfil de Escalania. Mientras sea `null`, el ícono se muestra sin enlace. */
    href: string | null;
}

/** Pendiente de Paul: los enlaces a cada perfil. */
export const REDES: RedSocial[] = [
    { nombre: 'Instagram', Icono: InstagramIcon, href: null },
    { nombre: 'TikTok', Icono: IconoTikTok, href: null },
    { nombre: 'LinkedIn', Icono: LinkedInIcon, href: null },
];

/** Línea final, bajo las columnas. */
export const PIE = {
    empresa: 'Escalania',
    lugar: 'Hecho en Perú',
};
