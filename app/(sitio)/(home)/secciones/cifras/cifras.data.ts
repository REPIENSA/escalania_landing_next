import type { SvgIconComponent } from '@mui/icons-material';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import NightsStayOutlinedIcon from '@mui/icons-material/NightsStayOutlined';
import SavingsOutlinedIcon from '@mui/icons-material/SavingsOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';

interface Cifra {
    id: string;
    Icono: SvgIconComponent;
    /** Número al que llega el conteo. */
    numero: number;
    prefijo?: string;
    sufijo?: string;
    descripcion: string;
}

export const CIFRAS_TITULO = 'Tu negocio, sin pausa.';

/**
 * Las cuatro cifras cuentan el recorrido del cliente, en orden: empieza,
 * funciona, le libera tiempo y otros ya lo comprobaron.
 */
export const CIFRAS: Cifra[] = [
    {
        id: 'inicio',
        Icono: RocketLaunchOutlinedIcon,
        numero: 5,
        sufijo: ' días',
        descripcion: 'Para tener tu oficina funcionando',
    },
    {
        id: 'horario',
        Icono: NightsStayOutlinedIcon,
        numero: 24,
        sufijo: '/7',
        descripcion: 'Tus agentes trabajando, sin horario ni feriados',
    },
    {
        id: 'horas',
        Icono: SavingsOutlinedIcon,
        numero: 700,
        sufijo: ' hrs',
        // Base: 4 oficinas × jornada de 44 h semanales (unas 176 h al mes cada una).
        // Pendiente de Paul: con los 3 equipos de hoy serían unas 528 h.
        descripcion: 'De trabajo al mes que ya no haces tú',
    },
    {
        id: 'empresas',
        Icono: StorefrontOutlinedIcon,
        numero: 27,
        prefijo: '+',
        descripcion: 'Empresas ya trabajan así',
    },
];
