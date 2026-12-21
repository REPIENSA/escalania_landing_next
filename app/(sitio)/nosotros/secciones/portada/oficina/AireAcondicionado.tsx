import { colores, coloresIlustracion as ci } from '@/ui/tema/colores';
import { ALTO_PARED, enAlto, metrosAlto, metrosPiso, puntos } from './geometria';

/*
 * Un split de pared, de los de oficina: 1 m de ancho, 32 cm de alto y 24 cm de
 * fondo, colgado al centro de la pared izquierda a 30 cm del techo. Se dibuja
 * como una caja pegada a la pared (i = 0) que sale hacia la oficina.
 */
const SPLIT = {
    centro: 0.5,
    ancho: metrosPiso(1),
    fondo: metrosPiso(0.24),
    arriba: ALTO_PARED - metrosAlto(0.3),
    alto: metrosAlto(0.32),
};

/** Línea fina y clara, para que se lea como un aparato blanco sin pesar. */
const LINEA = { stroke: ci.grisClaro, strokeWidth: 0.5, strokeLinejoin: 'round' as const };
const LINEA_TENUE = { stroke: ci.gris, strokeWidth: 0.4, strokeLinecap: 'round' as const };

/** El aire que sale: tres corrientes muy tenues, dónde nace cada una a lo ancho (de 0 a 1). */
const CORRIENTES = [0.25, 0.5, 0.75];

/**
 * El aire acondicionado de la pared izquierda: la caja con su tapa de rejilla,
 * el frente liso con su pantallita y su luz verde, la salida con la aleta
 * abierta y un soplo de aire que baja.
 */
export function AireAcondicionado() {
    const { centro, ancho, fondo: d, arriba, alto } = SPLIT;
    // j0 es el extremo del fondo (a la derecha en pantalla) y j1 el de adelante.
    const j0 = centro - ancho / 2;
    const j1 = centro + ancho / 2;
    const abajo = arriba - alto;
    const a = (i: number, j: number, h: number) => enAlto(i, j, h);
    /** Un punto del frente: `u` a lo ancho desde j0 y `h` a lo alto, ambos de 0 a 1. */
    const frente = (u: number, h: number, salida = 0) => a(d + salida, j0 + ancho * u, abajo + alto * h);

    return (
        <g>
            {/* Caja: tapa, frente y costado de adelante. */}
            <polygon points={puntos(a(0, j0, arriba), a(0, j1, arriba), a(d, j1, arriba), a(d, j0, arriba))} fill={ci.relleno} {...LINEA} />
            <polygon points={puntos(frente(0, 0), frente(1, 0), frente(1, 1), frente(0, 1))} fill={ci.rellenoClaro} {...LINEA} />
            <polygon
                points={puntos(a(d, j1, abajo), a(0, j1, abajo), a(0, j1, arriba), a(d, j1, arriba))}
                fill={ci.rellenoOscuro}
                {...LINEA}
            />

            {/* Rejilla de la tapa, por donde toma el aire. */}
            {[0.3, 0.55, 0.8].map((f) => (
                <line
                    key={f}
                    x1={a(d * f, j0 + ancho * 0.04, arriba)[0]}
                    y1={a(d * f, j0 + ancho * 0.04, arriba)[1]}
                    x2={a(d * f, j1 - ancho * 0.04, arriba)[0]}
                    y2={a(d * f, j1 - ancho * 0.04, arriba)[1]}
                    {...LINEA_TENUE}
                />
            ))}

            {/* Unión del panel frontal con la parte de abajo. */}
            <polyline points={puntos(frente(0, 0.42), frente(1, 0.42))} fill="none" {...LINEA_TENUE} />

            {/* Pantallita con la temperatura y la luz de encendido, cerca del extremo del fondo. */}
            <polygon points={puntos(frente(0.08, 0.6), frente(0.2, 0.6), frente(0.2, 0.8), frente(0.08, 0.8))} fill={ci.pantalla} />
            <polyline points={puntos(frente(0.1, 0.7), frente(0.18, 0.7))} fill="none" stroke={ci.grisClaro} strokeWidth={0.5} />
            <circle cx={frente(0.26, 0.7)[0]} cy={frente(0.26, 0.7)[1]} r={0.55} fill={colores.acentoVerde} />

            {/* Salida del aire: la ranura oscura y la aleta abierta hacia abajo. */}
            <polygon points={puntos(frente(0.05, 0.1), frente(0.95, 0.1), frente(0.95, 0.28), frente(0.05, 0.28))} fill={ci.pantalla} />
            <polygon
                points={puntos(frente(0.05, 0.1), frente(0.95, 0.1), frente(0.95, 0.02, d * 0.3), frente(0.05, 0.02, d * 0.3))}
                fill={ci.rellenoClaro}
                {...LINEA}
            />

            {/* Un soplo de aire que baja, apenas visible. */}
            <g fill="none" {...LINEA_TENUE} opacity={0.5} strokeDasharray="1.5 2">
                {CORRIENTES.map((u) => {
                    const [x0, y0] = frente(u, -0.05, d * 0.5);
                    const [x1, y1] = frente(u, -0.9, d * 2.2);
                    const [x2, y2] = frente(u - 0.04, -1.7, d * 3.2);
                    return <path key={u} d={`M${x0},${y0} Q${x1},${y1} ${x2},${y2}`} />;
                })}
            </g>
        </g>
    );
}
