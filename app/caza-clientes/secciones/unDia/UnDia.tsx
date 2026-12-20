import { UnDiaServicio } from '@/ui/componentes/servicio/UnDiaServicio';
import { MOMENTOS, UN_DIA } from './unDia.data';

/** Un día con tu oficina virtual, en rosa: de la búsqueda nocturna de Lupita a la respuesta. */
export function UnDia() {
    return <UnDiaServicio interes="caza-clientes" acento="rosa" {...UN_DIA} momentos={MOMENTOS} />;
}
