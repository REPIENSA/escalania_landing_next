import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import { PortadaServicio } from '@/ui/componentes/servicio/PortadaServicio';
import { Conversacion } from '../conversacion/Conversacion';
import { PORTADA_CAZADOR } from './portada.data';

/**
 * Portada de Caza Clientes, en rosa. Debajo, ya en blanco, la
 * conversación con Andrea, que ocupa el lugar de la cinta de Reels.
 */
export function Portada() {
    return (
        <PortadaServicio interes="caza-clientes" acento="rosa" Icono={TravelExploreRoundedIcon} {...PORTADA_CAZADOR}>
            <Conversacion />
        </PortadaServicio>
    );
}
