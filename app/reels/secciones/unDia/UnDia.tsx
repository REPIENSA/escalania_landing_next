import { UnDiaServicio } from '@/ui/componentes/servicio/UnDiaServicio';
import { MOMENTOS, UN_DIA } from './unDia.data';

/** Un día con tu oficina virtual, en verde: de los guiones de madrugada a las cifras de la noche. */
export function UnDia() {
    return <UnDiaServicio interes="reels" acento="verde" {...UN_DIA} momentos={MOMENTOS} />;
}
