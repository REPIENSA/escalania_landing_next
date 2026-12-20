import type { SvgIconComponent } from '@mui/icons-material';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import type { DatosFoto } from '@/ui/componentes/Foto';

export const HISTORIA = {
    titulo: '15 años de pasión.',
    texto: 'Escalania no apareció con la moda de la IA. Es el nuevo giro de un equipo peruano que lleva más de una década y media haciendo que la tecnología funcione para empresas reales.',
    /** Sin foto por ahora: Paul está eligiendo una. Con `src` vacío no se muestra nada. */
    foto: {
        src: '',
        descripcion: '',
    } satisfies DatosFoto,
};

export interface Hito {
    id: string;
    Icono: SvgIconComponent;
    titulo: string;
    texto: string;
}

/** La historia en cuatro momentos, del primero al que viene. */
export const HITOS: Hito[] = [
    {
        id: 'software',
        Icono: CodeRoundedIcon,
        titulo: 'Empezamos escribiendo código.',
        texto: 'Durante más de 15 años construimos sistemas a la medida para empresas peruanas: plataformas, aplicaciones y herramientas internas que tenían que funcionar todos los días.',
    },
    {
        id: 'cambio',
        Icono: ScienceOutlinedIcon,
        titulo: 'Vimos venir el cambio.',
        texto: 'Cuando la inteligencia artificial empezó a moverlo todo, no nos quedamos mirando. La probamos primero en nuestros propios proyectos, hasta separar lo que funciona de lo que es solo ruido.',
    },
    {
        id: 'escalania',
        Icono: HubOutlinedIcon,
        titulo: 'Nació Escalania.',
        texto: 'Tomamos lo que mejor sabemos hacer y lo convertimos en un nuevo giro: oficinas virtuales con agentes de IA que trabajan para tu negocio todos los días, construidas con la misma ingeniería de siempre.',
    },
    {
        id: 'futuro',
        Icono: TrendingUpRoundedIcon,
        titulo: 'Y esto recién empieza.',
        texto: 'Hoy son tres equipos: reels, prospección y reseñas. Mañana, cada área repetitiva de tu empresa puede tener su propio equipo de agentes.',
    },
];
