import { colores, coloresIlustracion as ci } from '@/ui/tema/colores';
import { centroCasilla, metrosAlto, type Casilla } from './geometria';
import { TRAZO } from './trazos';

/** Alto con el que está dibujada la planta, antes de escalarla. */
const ALTO_DIBUJO = 44;

interface PropsPlanta {
    casilla: Casilla;
    altoMetros: number;
}

/** Una planta en su maceta, al centro de su loseta y escalada a su alto real. */
export function Planta({ casilla, altoMetros }: PropsPlanta) {
    const [x, y] = centroCasilla(casilla);
    const k = metrosAlto(altoMetros) / ALTO_DIBUJO;

    return (
        <g transform={`translate(${x} ${y}) scale(${k})`}>
            <ellipse cx={0} cy={2} rx={12} ry={5} fill={ci.sombra} />
            <path d="M-8,-14 L8,-14 L6,0 L-6,0 Z" fill={ci.maceta} {...TRAZO} />
            {/* Tres hojas verdes con borde blanco, para que se distinga cada una. */}
            <g fill={colores.acentoVerde} stroke={ci.linea} strokeWidth={0.8}>
                <ellipse cx={-6} cy={-24} rx={6} ry={11} transform="rotate(-20 -6 -24)" />
                <ellipse cx={6} cy={-26} rx={6} ry={12} transform="rotate(18 6 -26)" />
                <ellipse cx={0} cy={-32} rx={5} ry={12} />
            </g>
        </g>
    );
}
