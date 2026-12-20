import { CierreServicio } from '@/ui/componentes/servicio/CierreServicio';
import { CIERRE_ESTRELLAS } from './cierre.data';

/** Cierre en blanco, después de los planes en negro. */
export function Cierre() {
    return <CierreServicio interes="cinco-estrellas" {...CIERRE_ESTRELLAS} tono="claro" />;
}
