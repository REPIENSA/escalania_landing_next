import type { SvgIconComponent } from '@mui/icons-material';
import VideoLibraryOutlinedIcon from '@mui/icons-material/VideoLibraryOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import VideocamOffOutlinedIcon from '@mui/icons-material/VideocamOffOutlined';
import RecordVoiceOverOutlinedIcon from '@mui/icons-material/RecordVoiceOverOutlined';
import TouchAppOutlinedIcon from '@mui/icons-material/TouchAppOutlined';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';

export interface CifraReels {
    id: string;
    Icono: SvgIconComponent;
    numero: number;
    prefijo?: string;
    sufijo?: string;
    descripcion: string;
}

/**
 * Ocho cifras que venden el servicio de un vistazo: cuánto aparece tu marca
 * y cuánto trabajo te quitas de encima. Son datos de cómo trabaja la oficina,
 * nunca topes (hay un plan personalizado) ni resultados sin medir.
 */
export const CIFRAS_REELS: CifraReels[] = [
    {
        id: 'mes',
        Icono: VideoLibraryOutlinedIcon,
        numero: 120,
        prefijo: '+',
        descripcion: 'reels al mes en cada red, desde el primer plan',
    },
    {
        id: 'redes',
        Icono: ShareOutlinedIcon,
        numero: 2,
        descripcion: 'redes con cada video: Instagram y TikTok, a la misma hora',
    },
    {
        id: 'anio',
        Icono: CalendarMonthOutlinedIcon,
        numero: 365,
        descripcion: 'días al año publicando, domingos y feriados incluidos',
    },
    {
        id: 'camara',
        Icono: VideocamOffOutlinedIcon,
        numero: 0,
        descripcion: 'horas grabando, editando o subiendo videos',
    },
    {
        id: 'voz',
        Icono: RecordVoiceOverOutlinedIcon,
        numero: 1,
        descripcion: 'sola grabación de tu voz, y tu oficina habla por ti cada día',
    },
    {
        id: 'ganchos',
        Icono: TouchAppOutlinedIcon,
        numero: 10,
        descripcion: 'tipos de gancho para que nadie pase de largo tus reels',
    },
    {
        id: 'temas',
        Icono: AutorenewRoundedIcon,
        numero: 20,
        prefijo: '+',
        descripcion: 'temas de tu negocio rotando, para que nunca suene repetido',
    },
    {
        id: 'informe',
        Icono: BarChartRoundedIcon,
        numero: 52,
        descripcion: 'informes al año con lo que mejor funcionó, uno cada martes',
    },
];
