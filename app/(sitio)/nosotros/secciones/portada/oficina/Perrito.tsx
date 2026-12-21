import { Box } from '@mui/material';
import { colores, coloresIlustracion as ci } from '@/ui/tema/colores';
import { animacionVaiven } from '@/ui/tema/movimiento';
import { centroCasilla, metrosAlto } from './geometria';
import type { PaseoPerrito } from './usePaseoPerrito';

/** Alto con el que está dibujado el perrito, antes de escalarlo a sus 0,45 m. */
const ALTO_DIBUJO = 26;
const ESCALA = metrosAlto(0.45) / ALTO_DIBUJO;

/** Patitas: dónde va cada una y su desfase, para que caminen alternadas. */
const PATITAS = [
    [-7, 0],
    [-3, 0.18],
    [4, 0.18],
    [8, 0],
];

/**
 * El perrito de la oficina, dibujado mirando a la derecha. Se desliza hasta
 * su loseta, se da la vuelta según hacia dónde va y mueve las patitas solo
 * mientras camina; la cola, todo el tiempo.
 */
export function Perrito({ casilla, haciaDerecha, camina, duracionS }: PaseoPerrito) {
    const [x, y] = centroCasilla(casilla);

    return (
        <g style={{ transform: `translate(${x}px, ${y}px)`, transition: `transform ${duracionS}s linear` }}>
            <g
                style={{
                    transform: haciaDerecha ? 'none' : 'scaleX(-1)',
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    transition: 'transform 0.25s ease',
                }}
            >
                <g transform={`scale(${ESCALA}) translate(0 -6)`}>
                    <ellipse cx={1} cy={12} rx={14} ry={3} fill={ci.sombra} />
                    {PATITAS.map(([px, retraso]) => (
                        <Box
                            key={px}
                            component="line"
                            x1={px}
                            y1={-2}
                            x2={px}
                            y2={6}
                            stroke={ci.linea}
                            strokeLinecap="round"
                            sx={animacionVaiven(0.36, retraso)}
                            style={{ animationPlayState: camina ? 'running' : 'paused' }}
                        />
                    ))}
                    <Box
                        component="path"
                        d="M-11,-4 Q-17,-12 -13,-16"
                        fill="none"
                        stroke={ci.linea}
                        strokeLinecap="round"
                        sx={{ ...animacionVaiven(0.3), transformOrigin: 'bottom right' }}
                    />
                    {/* Cuerpo, cabeza con su oreja, hocico, nariz y ojo. */}
                    <g stroke={ci.linea}>
                        <rect x={-12} y={-8} width={24} height={9} rx={4.5} fill={ci.rellenoClaro} />
                        <circle cx={13} cy={-9} r={6} fill={ci.rellenoClaro} />
                        <path d="M10,-14 L8,-6 L12,-9 Z" fill={ci.gris} strokeWidth={0.8} strokeLinejoin="round" />
                        <rect x={16} y={-9} width={5} height={4} rx={2} fill={ci.rellenoClaro} />
                    </g>
                    <circle cx={21} cy={-7.5} r={1.2} fill={ci.texto} />
                    <circle cx={14.5} cy={-10.5} r={1} fill={ci.texto} />
                    {/* Collar con su placa rosa. */}
                    <line x1={9} y1={-5} x2={11} y2={-2} stroke={colores.acentoRosa} />
                    <circle cx={10} cy={-1} r={1.4} fill={colores.acentoRosa} />
                </g>
            </g>
        </g>
    );
}
