import { Box } from '@mui/material';
import { colores, coloresIlustracion as ci } from '@/ui/tema/colores';
import { animacionGirar } from '@/ui/tema/movimiento';
import { ALTO_PARED, PLANO_DERECHO, metrosAlto, metrosLargo } from './geometria';
import { CONTORNO } from './trazos';

/*
 * Ventanal de oficina tecnológica, de 3,8 m de ancho: de 0,36 a 2,8 m de alto,
 * cuatro hojas altas, un travesaño a 2,25 m y la ciudad de noche detrás.
 * Medidas en coordenadas de la pared (ver PLANO_DERECHO).
 */
const VENTANAL = {
    x: metrosLargo(3),
    ancho: metrosLargo(3.8),
    arriba: ALTO_PARED - metrosAlto(2.8),
    abajo: ALTO_PARED - metrosAlto(0.36),
    travesano: ALTO_PARED - metrosAlto(2.25),
    hojas: 4,
};

/** Reloj de 1,44 m, centrado a lo largo y a lo alto en el tramo libre entre la esquina y el ventanal. */
const RELOJ = { cx: VENTANAL.x / 2, cy: ALTO_PARED / 2, r: metrosLargo(1.44) / 2 };

/** Estrellas del cielo: dónde está cada una, como parte del vidrio (de 0 a 1). */
const ESTRELLAS = [
    [0.08, 0.08],
    [0.22, 0.18],
    [0.4, 0.06],
    [0.55, 0.2],
    [0.68, 0.1],
    [0.3, 0.3],
];

/** Edificios que se ven por el ventanal: dónde empiezan, su ancho y su alto, como parte del vidrio (de 0 a 1). */
const EDIFICIOS = [
    [0, 0.1, 0.3],
    [0.09, 0.09, 0.46],
    [0.17, 0.1, 0.24],
    [0.26, 0.12, 0.58],
    [0.37, 0.08, 0.36],
    [0.44, 0.11, 0.5],
    [0.54, 0.09, 0.28],
    [0.62, 0.12, 0.64],
    [0.73, 0.08, 0.34],
    [0.8, 0.1, 0.48],
    [0.89, 0.11, 0.3],
];

/** Alturas de las ventanas de cada edificio, como parte de su alto. */
const PISOS_EDIFICIO = [0.2, 0.5];

/** Las únicas luces de color de la ciudad: [edificio, piso, color]. */
const LUCES_DE_COLOR: [number, number, string][] = [
    [3, 0.2, colores.acentoVerde],
    [7, 0.5, colores.acentoRosa],
];

const colorDeLuz = (edificio: number, pisoEdificio: number) =>
    LUCES_DE_COLOR.find(([e, p]) => e === edificio && p === pisoEdificio)?.[2] ?? ci.grisClaro;

function Ventanal() {
    const { x, ancho, arriba, abajo, travesano, hojas } = VENTANAL;
    const alto = abajo - arriba;
    const hoja = ancho / hojas;
    const luna = { cx: x + ancho * 0.84, cy: arriba + alto * 0.12 };

    return (
        <g>
            {/* Vidrio con el cielo, la luna menguante y unas estrellas. */}
            <rect x={x} y={arriba} width={ancho} height={alto} fill={ci.pantalla} />
            <circle cx={luna.cx} cy={luna.cy} r={3} fill={ci.grisClaro} />
            <circle cx={luna.cx + 1.3} cy={luna.cy - 1} r={2.6} fill={ci.pantalla} />
            {ESTRELLAS.map(([ex, ey]) => (
                <circle key={`${ex}-${ey}`} cx={x + ex * ancho} cy={arriba + ey * alto} r={0.5} fill={ci.texto} />
            ))}

            {/* La ciudad, con alguna luz prendida. */}
            {EDIFICIOS.map(([desde, anchoRelativo, altoRelativo], n) => {
                const ex = x + desde * ancho;
                const ew = anchoRelativo * ancho;
                const eh = altoRelativo * alto;
                return (
                    <g key={desde}>
                        <rect x={ex} y={abajo - eh} width={ew} height={eh} fill={ci.relleno} stroke={ci.gris} strokeWidth={0.4} />
                        {PISOS_EDIFICIO.map((p) => (
                            <rect key={p} x={ex + ew * 0.35} y={abajo - eh * (1 - p)} width={1.6} height={1.6} fill={colorDeLuz(n, p)} />
                        ))}
                    </g>
                );
            })}

            {/* Reflejos diagonales en el vidrio. */}
            <line x1={x + 3} y1={arriba + alto * 0.45} x2={x + hoja - 3} y2={arriba + alto * 0.15} stroke={ci.texto} opacity={0.1} />
            <line
                x1={x + hoja * 2 + 3}
                y1={arriba + alto * 0.5}
                x2={x + hoja * 3 - 3}
                y2={arriba + alto * 0.2}
                stroke={ci.texto}
                opacity={0.08}
            />

            {/* Perfiles delgados: marco, hojas y travesaño. */}
            <g {...CONTORNO}>
                <rect x={x} y={arriba} width={ancho} height={alto} fill="none" />
                {Array.from({ length: hojas - 1 }, (_, n) => x + hoja * (n + 1)).map((xh) => (
                    <line key={xh} x1={xh} y1={arriba} x2={xh} y2={abajo} />
                ))}
                <line x1={x} y1={travesano} x2={x + ancho} y2={travesano} />
            </g>
        </g>
    );
}

/** Reloj de pared grande y simple, solo de líneas: esfera, cuatro marcas y dos agujas. */
function Reloj() {
    const { cx, cy, r } = RELOJ;

    return (
        <g stroke={ci.linea} strokeWidth={1} strokeLinecap="round">
            <circle cx={cx} cy={cy} r={r} fill="none" />
            {[0, 90, 180, 270].map((grados) => (
                <line key={grados} x1={cx} y1={cy - r + 1.5} x2={cx} y2={cy - r + 4} transform={`rotate(${grados} ${cx} ${cy})`} />
            ))}
            {/* Aguja de las horas, quieta, y minutero que da la vuelta. */}
            <line x1={cx} y1={cy} x2={cx + r * 0.45} y2={cy + r * 0.2} />
            <Box component="line" x1={cx} y1={cy} x2={cx} y2={cy - r * 0.7} sx={animacionGirar(12)} />
            <circle cx={cx} cy={cy} r={1.2} fill={colores.acentoRosa} stroke="none" />
        </g>
    );
}

/** La pared derecha: el reloj cerca de la esquina y el ventanal. */
export function ParedDerecha() {
    return (
        <g transform={PLANO_DERECHO}>
            <Reloj />
            <Ventanal />
        </g>
    );
}
