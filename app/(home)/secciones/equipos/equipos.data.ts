import type { SvgIconComponent } from '@mui/icons-material';
import VideoLibraryRoundedIcon from '@mui/icons-material/VideoLibraryRounded';
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import type { Acento } from '@/ui/componentes/servicio/acento';

export interface Equipo {
    id: string;
    nombre: string;
    /** El mismo ícono que lleva en el menú y en la portada de su página. */
    Icono: SvgIconComponent;
    descripcion: string;
    /** Cuatro razones para contratarlo, desde lo que vive el cliente. Cada una cabe en una línea en escritorio. Sin cantidad de reels: ahuyenta a quien quiere otra. */
    incluye: [string, string, string, string];
    /** Precio al mes del plan más económico. */
    precio: string;
    href: string;
    acento: Acento;
}

/** Etiqueta del botón de cada equipo. */
export const EQUIPOS_ACCION = 'Más información';

export const EQUIPOS_TITULO = 'Nuestros equipos estrella.';

export const EQUIPOS: Equipo[] = [
    {
        id: 'reels',
        nombre: 'Fábrica de Reels',
        Icono: VideoLibraryRoundedIcon,
        descripcion: 'Tu marca, todos los días en la pantalla de quien te puede comprar.',
        incluye: [
            'Apareces a diario sin grabar un solo video.',
            'Te tienen en mente antes de comprar.',
            'Sigue publicando cuando tú no puedes.',
            'Repite lo que engancha, descarta lo que aburre.',
        ],
        precio: 'US$239',
        href: '/reels',
        acento: 'verde',
    },
    {
        id: 'correos',
        nombre: 'Caza Clientes',
        Icono: TravelExploreRoundedIcon,
        descripcion: 'Abre conversaciones con las empresas que siempre quisiste tener de clientes.',
        incluye: [
            'Le escribe a quien firma, no a un buzón de informes.',
            'Cada correo parece escrito por ti después de 2 días investigando.',
            'Insiste por ti cuando nadie contesta.',
            'Tú solo hablas con los que ya respondieron.',
        ],
        precio: 'US$250',
        href: '/caza-clientes',
        acento: 'rosa',
    },
    {
        id: 'resenas',
        nombre: '5 Estrellas',
        Icono: StarRoundedIcon,
        descripcion: 'Antes de entrar a tu local, te buscan en Google. Que les guste lo que leen.',
        incluye: [
            'Responde todas las reseñas en menos de 30 minutos.',
            'La queja llega a tu WhatsApp ya con respuesta.',
            'El que se iba callado ahora opina en Google.',
            'Cada lunes sabes por qué vuelven y por qué no.',
        ],
        precio: 'US$69',
        href: '/restaurantes',
        acento: 'verde',
    },
];
