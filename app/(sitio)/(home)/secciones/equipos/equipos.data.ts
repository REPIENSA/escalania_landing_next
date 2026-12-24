import SmartToyRoundedIcon from '@mui/icons-material/SmartToyRounded';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import { EQUIPOS_BASE, type DatosEquipo } from '@/ui/componentes/equipos/equipos';

/** Nombre, ícono, ruta y color vienen de `EQUIPOS_BASE`, compartido con el menú y Nuestros agentes. */
export interface Equipo extends DatosEquipo {
    /** Qué es, en una frase. Va en grande, debajo del nombre. */
    promesa: string;
    /** Qué hace el equipo, en palabras simples: quien no conoce el servicio lo entiende aquí. */
    queHace: string;
    /** A quién le sirve: el cliente se reconoce aquí. */
    paraQuien: string;
    /** El resultado que se lleva el cliente: lo que gana, no solo lo que se hace. */
    queRecibes: string;
    /** Precio al mes del plan más económico. */
    precio: string;
}

/** Los tres bloques de cada equipo, en orden: de qué campo sale el texto, su título y su ícono. */
export const EQUIPOS_BLOQUES = [
    { campo: 'queHace', titulo: '¿Qué hace?', Icono: SmartToyRoundedIcon },
    { campo: 'paraQuien', titulo: '¿Para quién va dirigido?', Icono: WorkRoundedIcon },
    { campo: 'queRecibes', titulo: 'Lo que recibes', Icono: TrendingUpRoundedIcon },
] as const;

/** Etiqueta del botón de cada equipo. */
export const EQUIPOS_ACCION = 'Más información';

export const EQUIPOS_TITULO = 'Nuestros equipos de agentes de IA';

export const EQUIPOS: Equipo[] = [
    {
        ...EQUIPOS_BASE['reels'],
        promesa: 'Reels diarios para tus redes, sin grabar.',
        queHace:
            'Agentes de IA que crean y publican reels para tu marca todos los días. Escriben el guion, arman el video y lo suben a tus redes. Tú no grabas nada.',
        paraQuien: 'Marcas que necesitan estar presentes en redes y no tienen tiempo de grabar.',
        queRecibes:
            'Volumen y calidad: contenido nuevo en tus redes cada día, para que tu marca esté siempre en la pantalla de quien te puede comprar.',
        precio: 'US$350',
    },
    {
        ...EQUIPOS_BASE['caza-clientes'],
        promesa: 'Correos que consiguen reuniones con empresas.',
        queHace:
            'Agentes de IA que encuentran empresas que podrían comprarte, investigan a quien decide y le escriben un correo pensado para él. Si no responde, insisten.',
        paraQuien: 'Empresas que venden a otras empresas y quieren más reuniones.',
        queRecibes: 'Más reuniones con empresas, más ventas y clientes que compran con un ticket más alto.',
        precio: 'US$280',
    },
    {
        ...EQUIPOS_BASE['5-estrellas'],
        promesa: 'Reseñas de Google respondidas y más estrellas.',
        queHace:
            'Agentes de IA que cuidan tu reputación en Google. Responden cada reseña, te avisan por WhatsApp cuando llega una queja y logran que más clientes contentos opinen.',
        paraQuien: 'Restaurantes y locales que dependen de su nota en Google.',
        queRecibes: 'Todas tus reseñas respondidas, más estrellas y un mejor lugar en Google Maps, donde te eligen antes de entrar.',
        precio: 'US$69',
    },
];
