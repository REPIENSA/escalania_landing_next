import { CierreServicio } from '@/ui/componentes/servicio/CierreServicio';
import { CIERRE_CAZADOR } from './cierre.data';

/** Cierre en blanco, después de los planes en negro. */
export function Cierre() {
    return <CierreServicio interes="caza-clientes" {...CIERRE_CAZADOR} tono="claro" />;
}
