import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { PortadaServicio } from '@/ui/componentes/servicio/PortadaServicio';
import { Rescate } from '../rescate/Rescate';
import { PORTADA_ESTRELLAS } from './portada.data';

/** Portada de 5 Estrellas, en verde. Debajo, ya en blanco, una reseña mala atendida en 8 minutos. */
export function Portada() {
    return (
        <PortadaServicio interes="cinco-estrellas" acento="verde" Icono={StarRoundedIcon} {...PORTADA_ESTRELLAS}>
            <Rescate />
        </PortadaServicio>
    );
}
