import type { SvgIconComponent } from '@mui/icons-material';
import VideoLibraryRoundedIcon from '@mui/icons-material/VideoLibraryRounded';
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import type { Acento } from '@/ui/componentes/servicio/acento';
import type { IdCara } from '@/ui/componentes/agentes/CaraAgente';
import { AGENTES as AGENTES_REELS } from '@/app/reels/secciones/equipo/equipo.data';
import { AGENTES as AGENTES_CAZA } from '@/app/caza-clientes/secciones/equipo/equipo.data';
import { AGENTES as AGENTES_ESTRELLAS } from '@/app/restaurantes/secciones/equipo/equipo.data';

interface Presentacion {
    /** Lo que lo hace bueno, en una frase. */
    talento: string;
    /** Tres cosas que hace y que uno esperaría de un experto. Una línea cada una, con punto. */
    domina: [string, string, string];
}

export interface AgentePresentado extends Presentacion {
    id: IdCara;
    nombre: string;
    rol: string;
    acento: Acento;
}

export interface EquipoDeAgentes {
    id: string;
    nombre: string;
    /** El mismo ícono que lleva en el menú y en la portada de su página. */
    Icono: SvgIconComponent;
    acento: Acento;
    texto: string;
    href: string;
    agentes: AgentePresentado[];
}

/**
 * Cómo se presenta cada agente aquí: como alguien que domina su oficio. Todo
 * sale de lo que ya promete la página de su equipo; nada de herramientas.
 */
const PRESENTACIONES: Record<IdCara, Presentacion> = {
    guionardo: {
        talento: 'Sabe qué frase detiene el dedo de quien está a punto de pasar de largo.',
        domina: [
            'A las 3 de la mañana ya escribe tus reels del día.',
            'Le da a tu marca su carácter: rebelde, sabio o protector.',
            'Te deja la historia lista, de la primera frase a la última.',
        ],
    },
    videncio: {
        talento: 'No suelta un video hasta que se ve como hecho en estudio.',
        domina: [
            'Arma el reel con tu voz, sin que te pongas a grabar.',
            'Elige la música y las imágenes que pide cada historia.',
            'Le pone letras a todo, para quien mira sin sonido.',
        ],
    },
    ignacio: {
        talento: 'Sabe a qué hora tu público está mirando Instagram.',
        domina: [
            'Publica cada reel a la hora justa.',
            'Escribe el texto que hace comentar a tu público.',
            'Sale a publicar también los domingos y los feriados.',
        ],
    },
    tito: {
        talento: 'Conoce el ritmo de TikTok como nadie.',
        domina: [
            'Elige la hora y el texto que llevan más lejos cada reel.',
            'Reconoce los que mejor van y los hace llegar a más gente.',
            'Se coordina con Ignacio y sales en las dos redes a la vez.',
        ],
    },
    lupita: {
        talento: 'Antes de escribirle a una empresa, ya sabe qué le duele.',
        domina: [
            'Lee su web, sus redes, sus reseñas y sus avisos de empleo.',
            'Descubre quién decide la compra y cuál es su correo.',
            'Descarta a las que no encajan con tu cliente ideal.',
        ],
    },
    emiliano: {
        talento: 'Cada correo suyo parece escrito por ti después de 2 días investigando.',
        domina: [
            'Abre con el mejor dato que encontró Lupita.',
            'Cierra con una pregunta fácil de contestar.',
            'Si nadie contesta, insiste dos veces más sin cansar.',
        ],
    },
    estrella: {
        talento: 'Responde todas tus reseñas en menos de 30 minutos.',
        domina: [
            'Agradece el plato que nombró cada cliente, en su idioma.',
            'Ante una queja, se disculpa y le avisa a tu gerente.',
            'Nunca publica un caso delicado sin tu aprobación.',
        ],
    },
    calixto: {
        talento: 'Encuentra lo que tus clientes repiten y nadie te cuenta.',
        domina: [
            'Sabe qué plato elogian más y qué noche falla el delivery.',
            'Cada lunes te dice qué corregir primero.',
            'Cada mes te compara con tres competidores de tu zona.',
        ],
    },
};

/** Nombre, rol y acento vienen de la página de cada equipo, para que nunca digan cosas distintas. */
function presentar(agentes: { id: IdCara; nombre: string; rol: string; acento: Acento }[]): AgentePresentado[] {
    return agentes.map(({ id, nombre, rol, acento }) => ({ id, nombre, rol, acento, ...PRESENTACIONES[id] }));
}

/** Los tres equipos, en el mismo orden que el menú y el home. */
export const EQUIPOS_DE_AGENTES: EquipoDeAgentes[] = [
    {
        id: 'fabrica-de-reels',
        nombre: 'Fábrica de Reels',
        Icono: VideoLibraryRoundedIcon,
        acento: 'verde',
        texto: 'Cuatro talentos para que tu marca aparezca todos los días.',
        href: '/reels',
        agentes: presentar(AGENTES_REELS),
    },
    {
        id: 'caza-clientes',
        nombre: 'Caza Clientes',
        Icono: TravelExploreRoundedIcon,
        acento: 'rosa',
        texto: 'Ella investiga, él escribe y tú hablas con los que responden.',
        href: '/caza-clientes',
        agentes: presentar(AGENTES_CAZA),
    },
    {
        id: 'cinco-estrellas',
        nombre: '5 Estrellas',
        Icono: StarRoundedIcon,
        acento: 'verde',
        texto: 'Dos pares de ojos sobre todo lo que dicen de tu restaurante en Google.',
        href: '/restaurantes',
        agentes: presentar(AGENTES_ESTRELLAS),
    },
];
