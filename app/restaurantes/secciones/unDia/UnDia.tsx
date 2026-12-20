import { UnDiaServicio } from '@/ui/componentes/servicio/UnDiaServicio';
import { MOMENTOS, UN_DIA } from './unDia.data';

/** Un día con tu oficina virtual, en verde: del QR en la mesa al informe del lunes. */
export function UnDia() {
    return <UnDiaServicio interes="cinco-estrellas" acento="verde" {...UN_DIA} momentos={MOMENTOS} />;
}
