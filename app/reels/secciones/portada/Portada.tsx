import VideoLibraryRoundedIcon from '@mui/icons-material/VideoLibraryRounded';
import { PortadaServicio } from '@/ui/componentes/servicio/PortadaServicio';
import { PORTADA_REELS } from './portada.data';
import { Mosaico } from './Mosaico';

/** Portada de Fábrica de Reels, en verde. Debajo, ya en blanco, la cinta con las cifras y los reels. */
export function Portada() {
    return (
        <PortadaServicio interes="reels" acento="verde" Icono={VideoLibraryRoundedIcon} producto={PORTADA_REELS.producto} titular={PORTADA_REELS.titular} bajada={PORTADA_REELS.bajada}>
            <Mosaico />
        </PortadaServicio>
    );
}
