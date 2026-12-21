import { UnDiaServicio } from '@/ui/componentes/servicio/UnDiaServicio';
import { MOMENTOS, UN_DIA } from './unDia.data';

/** Un día con tu equipo de IA, con los acentos en verde: de los guiones de madrugada a la revisión de cada martes. */
export function UnDia() {
    return <UnDiaServicio interes="reels" acento="verde" {...UN_DIA} momentos={MOMENTOS} />;
}
