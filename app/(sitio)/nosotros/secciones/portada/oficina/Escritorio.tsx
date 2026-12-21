import { Box } from '@mui/material';
import { coloresIlustracion as ci } from '@/ui/tema/colores';
import { animacionTeclear } from '@/ui/tema/movimiento';
import { LOSETA, enAlto, metrosAlto, piso, puntos, type Punto } from './geometria';
import { centroEnPiso, type Agente } from './distribucion';
import { TRAZO, TRAZO_FIJO, TRAZO_SUAVE } from './trazos';

/*
 * El cubículo, en unidades del piso y centrado en su loseta. Mide 0,84 de la
 * loseta por lado: dos paneles de 1,1 m atrás, un escritorio de 0,6 m pegado
 * al panel derecho con su monitor, y el agente sentado de espaldas.
 */
const CUBICULO = {
    mitad: LOSETA * 0.42,
    fondoEscritorio: LOSETA * 0.3,
    altoPanel: metrosAlto(1.1),
    altoEscritorio: metrosAlto(0.6),
};

/** El agente se dibuja de 35 px de alto; sentado, con su antena, mide 1,45 m. */
const ESCALA_AGENTE = metrosAlto(1.45) / 35;
/** Va sentado en una silla: su cuerpo empieza a esta altura del piso. */
const ALTURA_ASIENTO = metrosAlto(0.15);
/** Las líneas de código del monitor: largo de cada una, de arriba abajo. */
const LINEAS_CODIGO = [9, 13, 7];

/** La loseta del puesto, marcada en el piso para que se vea que el cubículo está dentro de ella. */
function LosetaOcupada({ i, j }: { i: number; j: number }) {
    const m = LOSETA / 2;
    return (
        <polygon
            points={puntos(piso(i - m, j - m), piso(i + m, j - m), piso(i + m, j + m), piso(i - m, j + m))}
            fill={ci.relleno}
            stroke={ci.gris}
            strokeWidth={0.8}
        />
    );
}

/** Un agente en su cubículo, tecleando frente a su monitor. */
export function Escritorio({ casilla, acento, ritmo }: Agente) {
    const [i, j] = centroEnPiso(casilla);
    const { mitad: m, fondoEscritorio: f, altoPanel: hp, altoEscritorio: he } = CUBICULO;

    // Esquinas de los paneles: atrás, derecha e izquierda.
    const atras = (alto: number) => enAlto(i - m, j - m, alto);
    const derecha = (alto: number) => enAlto(i + m, j - m, alto);
    const izquierda = (alto: number) => enAlto(i - m, j + m, alto);
    // El escritorio va pegado al panel derecho, a lo largo de todo el cubículo.
    const e1 = (alto: number) => enAlto(i - m, j - m, alto);
    const e2 = (alto: number) => enAlto(i + m, j - m, alto);
    const e3 = (alto: number) => enAlto(i + m, j - m + f, alto);
    const e4 = (alto: number) => enAlto(i - m, j - m + f, alto);
    // Monitor: de pie sobre el escritorio, paralelo al panel derecho.
    const anchoMonitor = m * 0.75;
    const baseMonitor = j - m + f * 0.35;
    const mon1 = enAlto(i - anchoMonitor, baseMonitor, he + 3);
    const mon2 = enAlto(i + anchoMonitor, baseMonitor, he + 3);
    const subir = (p: Punto, alto: number): Punto => [p[0], p[1] - alto];
    const [pieX, pieY] = enAlto(i, baseMonitor, he);
    // El agente, sentado de espaldas frente al monitor.
    const [rx, ry] = piso(i, j + m * 0.35);

    return (
        <g>
            <LosetaOcupada i={i} j={j} />

            {/* Paneles de atrás, con su borde de acento arriba. */}
            <polygon points={puntos(izquierda(0), atras(0), atras(hp), izquierda(hp))} fill={ci.rellenoOscuro} {...TRAZO} />
            <polygon points={puntos(atras(0), derecha(0), derecha(hp), atras(hp))} fill={ci.relleno} {...TRAZO} />
            <polyline
                points={puntos(izquierda(hp), atras(hp), derecha(hp))}
                fill="none"
                stroke={acento}
                strokeWidth={1}
                strokeLinecap="round"
            />

            {/* Escritorio. */}
            <polygon points={puntos(e4(he), e3(he), e3(0), e4(0))} fill={ci.rellenoOscuro} {...TRAZO} />
            <polygon points={puntos(e3(he), e2(he), e2(0), e3(0))} fill={ci.pantalla} {...TRAZO} />
            <polygon points={puntos(e1(he), e2(he), e3(he), e4(he))} fill={ci.rellenoClaro} {...TRAZO} />

            {/* Monitor encendido, con líneas que parecen código: la primera, del color del puesto. */}
            <line x1={pieX} y1={pieY} x2={pieX} y2={pieY - 4} stroke={ci.linea} strokeWidth={1} />
            <polygon points={puntos(mon1, mon2, subir(mon2, 14), subir(mon1, 14))} fill={ci.pantalla} {...TRAZO} />
            {LINEAS_CODIGO.map((largo, fila) => {
                const [x, y] = subir(mon1, 13 - fila * 3);
                return (
                    <line
                        key={fila}
                        x1={x + 3}
                        y1={y + 1.5}
                        x2={x + 3 + largo}
                        y2={y + 1.5 + largo / 2}
                        stroke={fila === 0 ? acento : ci.grisClaro}
                        strokeWidth={1}
                    />
                );
            })}

            {/* Silla y agente, de espaldas, dibujados de 35 px y escalados a su alto real. */}
            <Box
                component="g"
                transform={`translate(${rx} ${ry - ALTURA_ASIENTO}) scale(${ESCALA_AGENTE}) translate(${-rx} ${-ry})`}
                sx={TRAZO_FIJO}
            >
                <ellipse cx={rx} cy={ry} rx={7} ry={3.5} fill={ci.sombra} />
                <rect x={rx - 6} y={ry - 15} width={12} height={13} rx={5} fill={ci.rellenoClaro} {...TRAZO} />
                <rect x={rx - 6.5} y={ry - 27} width={13} height={11} rx={4.5} fill={ci.rellenoClaro} {...TRAZO} />
                <line x1={rx} y1={ry - 27} x2={rx} y2={ry - 32} stroke={ci.linea} />
                <circle cx={rx} cy={ry - 33.5} r={2} fill={acento} />
                {/* Manos sobre el teclado, que suben y bajan cada una a su ritmo. */}
                {[
                    [rx - 10, ritmo],
                    [rx + 6, ritmo + 0.16],
                ].map(([x, retraso]) => (
                    <Box
                        key={x}
                        component="rect"
                        x={x}
                        y={ry - 13}
                        width={4}
                        height={3}
                        rx={1.5}
                        fill={ci.linea}
                        sx={animacionTeclear(retraso)}
                    />
                ))}
                {/* Respaldo de la silla, que tapa la parte baja de la espalda. */}
                <rect x={rx - 7} y={ry - 9} width={14} height={9} rx={3} fill={ci.rellenoOscuro} {...TRAZO_SUAVE} />
            </Box>
        </g>
    );
}
