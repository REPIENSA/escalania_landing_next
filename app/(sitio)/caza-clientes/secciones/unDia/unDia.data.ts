import type { MomentoDia } from '@/ui/componentes/servicio/UnDiaServicio';
import TravelExploreOutlinedIcon from '@mui/icons-material/TravelExploreOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import ScheduleSendOutlinedIcon from '@mui/icons-material/ScheduleSendOutlined';
import MarkEmailReadOutlinedIcon from '@mui/icons-material/MarkEmailReadOutlined';

export const UN_DIA = {
    /** "tu" va en rosa, como en Fábrica de Reels va en verde: el equipo es del cliente. */
    titulo: { antes: 'Un día con ', resalte: 'tu', despues: ' equipo de IA.' },
    texto: 'Cada noche, Lupita investiga tu ciudad buscándote potenciales clientes con los filtros que tú le proporcionaste. En la mañana, cuando abres tu correo, Emiliano ya escribió y envió correos tan precisos que tu futuro cliente pensará que tienes un equipo dedicado a investigarlo.',
} as const;

export const MOMENTOS: MomentoDia[] = [
    {
        id: 'busqueda',
        cuando: '11:00 p. m.',
        titulo: 'Lupita sale a buscar',
        texto: 'Elige en el mapa de tu ciudad las empresas que encajan con tu cliente ideal.',
        Icono: TravelExploreOutlinedIcon,
    },
    {
        id: 'ficha',
        cuando: '2:00 a. m.',
        titulo: 'Cada empresa, investigada',
        texto: 'Revisa su web, sus redes, LinkedIn, reseñas, avisos de empleo y noticias, y encuentra el correo de quien decide.',
        Icono: FactCheckOutlinedIcon,
    },
    {
        id: 'redaccion',
        cuando: '7:00 a. m.',
        titulo: 'Emiliano escribe',
        texto: 'Un correo distinto para cada empresa, con sus dos seguimientos listos.',
        Icono: EditNoteRoundedIcon,
    },
    {
        id: 'envio',
        cuando: 'Durante la mañana',
        titulo: 'Salen desde tu casilla',
        texto: 'Con tu nombre y a un ritmo que los deja en la bandeja de entrada, no en spam.',
        Icono: ScheduleSendOutlinedIcon,
    },
    {
        id: 'respuesta',
        cuando: 'Cuando responden',
        titulo: 'La conversación es tuya',
        texto: 'La respuesta llega a tu bandeja y tú cierras. Cada semana ves quién respondió.',
        Icono: MarkEmailReadOutlinedIcon,
    },
];
