import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import { PortadaServicio } from '@/ui/componentes/servicio/PortadaServicio';
import { Busqueda } from '../busqueda/Busqueda';
import { PORTADA_CAZADOR } from './portada.data';

/**
 * Portada de Caza Clientes, en rosa. Debajo, ya en blanco, la
 * búsqueda: el mapa donde Lupita encuentra la empresa y el correo de Emiliano.
 */
export function Portada() {
    return (
        <PortadaServicio interes="caza-clientes" acento="rosa" Icono={TravelExploreRoundedIcon} {...PORTADA_CAZADOR}>
            <Busqueda />
        </PortadaServicio>
    );
}
