import type { SvgIconComponent } from '@mui/icons-material';
import VideoLibraryRoundedIcon from '@mui/icons-material/VideoLibraryRounded';
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';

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
                etiqueta: 'Fábrica de Reels',
                descripcion: 'Reels diarios con tu voz',
                href: '/reels',
                Icono: VideoLibraryRoundedIcon,
            },
            {
                etiqueta: 'Caza Clientes',
                descripcion: 'Correos que consiguen reuniones',
                href: '/caza-clientes',
                Icono: TravelExploreRoundedIcon,
            },
            {
                etiqueta: '5 Estrellas',
                descripcion: 'Más reseñas reales en Google',
                href: '/restaurantes',
                Icono: StarRoundedIcon,
            },
        ],
    },
    { etiqueta: 'Nuestros agentes', href: '/agentes' },
];

/** Llamada a la acción principal del header. */
export const CTA_HEADER: EnlaceNavegacion = {
    etiqueta: 'Diagnóstico gratis',
    href: '/diagnostico',
};
