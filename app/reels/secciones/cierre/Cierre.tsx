import { CierreServicio } from '@/ui/componentes/servicio/CierreServicio';
import { CIERRE_REELS } from './cierre.data';

/** Cierre en negro, después de los planes en blanco. */
export function Cierre() {
    return <CierreServicio interes="reels" {...CIERRE_REELS} tono="oscuro" />;
}
