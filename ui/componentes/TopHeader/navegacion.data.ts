import type { SvgIconComponent } from '@mui/icons-material';
import { EQUIPOS_BASE } from '@/ui/componentes/equipos/equipos';

export interface EnlaceNavegacion {
    etiqueta: string;
    href: string;
}

export interface OpcionMenu {
    etiqueta: string;
    /** Qué hace, en 4 o 5 palabras. */
    descripcion: string;
    href: string;
    /** Ícono del equipo: el mismo que lleva la portada de su página. */
    Icono: SvgIconComponent;
}

export interface ItemNavegacion {
    etiqueta: string;
    /** Destino directo. Si el item tiene `subitems`, este se ignora. */
    href?: string;
    /** Opciones que se muestran en un menú desplegable. */
    subitems?: OpcionMenu[];
}

/**
 * Opciones del header, en el orden en que se muestran.
 */
export const ITEMS_NAVEGACION: ItemNavegacion[] = [
    { etiqueta: 'Inicio', href: '/' },
    { etiqueta: 'Nosotros', href: '/nosotros' },
    {
        etiqueta: 'Equipos',
        subitems: [
            {
                etiqueta: EQUIPOS_BASE['reels'].nombre,
                descripcion: 'Reels diarios con tu voz',
                href: EQUIPOS_BASE['reels'].href,
                Icono: EQUIPOS_BASE['reels'].Icono,
            },
            {
                etiqueta: EQUIPOS_BASE['caza-clientes'].nombre,
                descripcion: 'Correos que consiguen reuniones',
                href: EQUIPOS_BASE['caza-clientes'].href,
                Icono: EQUIPOS_BASE['caza-clientes'].Icono,
            },
            {
                etiqueta: EQUIPOS_BASE['5-estrellas'].nombre,
                descripcion: 'Más reseñas reales en Google',
                href: EQUIPOS_BASE['5-estrellas'].href,
                Icono: EQUIPOS_BASE['5-estrellas'].Icono,
            },
        ],
    },
    { etiqueta: 'Nuestros agentes', href: '/agentes' },
];

/** Llamada a la acción principal del header. */
export const CTA_HEADER: EnlaceNavegacion = {
    etiqueta: 'Agenda una demo',
    href: '/agenda',
};
