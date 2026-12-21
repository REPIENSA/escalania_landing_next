import type { MomentoDia } from '@/ui/componentes/servicio/UnDiaServicio';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import MovieCreationOutlinedIcon from '@mui/icons-material/MovieCreationOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import PublishRoundedIcon from '@mui/icons-material/PublishRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';

export const UN_DIA = {
    /** "tu" va en verde: el equipo es del cliente. */
    titulo: { antes: 'Un día con ', resalte: 'tu', despues: ' equipo de IA.' },
    texto: 'Mientras duermes, tus reels ya se están escribiendo. Cuando abres tu negocio, el primero ya salió.',
} as const;

/** El día en orden. La publicación no tiene hora fija: va repartida en el día. */
export const MOMENTOS: MomentoDia[] = [
    {
        id: 'guion',
        cuando: '3:00 a. m.',
        titulo: 'Se escriben los guiones',
        texto: 'Guionardo escribe los reels del día, cada uno con su gancho, sus tomas y su portada.',
        Icono: EditNoteRoundedIcon,
    },
    {
        id: 'video',
        cuando: '5:00 a. m.',
        titulo: 'Se producen los videos',
        texto: 'Videncio los edita con tu voz, fondos, subtítulos y música.',
        Icono: MovieCreationOutlinedIcon,
    },
    {
        id: 'revision',
        cuando: 'Antes de publicar',
        titulo: 'Tú eliges',
        texto: 'Tú decides si tus reels salen en automático o si prefieres revisarlos y aprobarlos antes de publicar.',
        Icono: VisibilityOutlinedIcon,
    },
    {
        id: 'publicacion',
        cuando: 'A distintas horas del día',
        titulo: 'Salen en tus redes',
        texto: 'Ignacio y Tito publican cada reel en Instagram y TikTok a la vez, en los horarios que mejor le funcionan a tu público.',
        Icono: PublishRoundedIcon,
    },
    {
        id: 'informe',
        cuando: 'Cada martes',
        titulo: 'Nos juntamos para ver qué funcionó',
        texto: 'Revisamos contigo los ganchos, temas y horarios que mejor resultaron, y afinamos la semana.',
        Icono: BarChartRoundedIcon,
    },
];
