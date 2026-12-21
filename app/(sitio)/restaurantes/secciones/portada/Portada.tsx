import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { PortadaServicio } from '@/ui/componentes/servicio/PortadaServicio';
import { Ejemplo } from '../ejemplo/Ejemplo';
import { PORTADA_ESTRELLAS } from './portada.data';

/** Portada de 5 Estrellas, en verde. Debajo, ya en blanco, el ejemplo de la cevichería. */
export function Portada() {
    return (
        <PortadaServicio interes="cinco-estrellas" acento="verde" Icono={StarRoundedIcon} {...PORTADA_ESTRELLAS}>
            <Ejemplo />
        </PortadaServicio>
    );
}
