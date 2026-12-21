import type { SvgIconComponent } from '@mui/icons-material';
import VideoLibraryRoundedIcon from '@mui/icons-material/VideoLibraryRounded';
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import type { Acento } from '@/ui/componentes/servicio/acento';

/** Lo que identifica a un equipo en todo el sitio: menú, home y Nuestros agentes. */
export interface DatosEquipo {
    id: IdEquipo;
    nombre: string;
    /** El mismo ícono en el menú, en el home y en la portada de su página. */
    Icono: SvgIconComponent;
    href: string;
    acento: Acento;
}

export type IdEquipo = 'reels' | 'caza-clientes' | '5-estrellas';

/**
 * Los tres equipos, en el orden en que se muestran. Para renombrar un
 * equipo, cambiar su ruta, su ícono o su color, se toca solo aquí.
 */
export const EQUIPOS_BASE: Record<IdEquipo, DatosEquipo> = {
    reels: { id: 'reels', nombre: 'Fábrica de Reels', Icono: VideoLibraryRoundedIcon, href: '/reels', acento: 'verde' },
    'caza-clientes': { id: 'caza-clientes', nombre: 'Caza Clientes', Icono: TravelExploreRoundedIcon, href: '/caza-clientes', acento: 'rosa' },
    '5-estrellas': { id: '5-estrellas', nombre: '5 Estrellas', Icono: StarRoundedIcon, href: '/restaurantes', acento: 'verde' },
};
