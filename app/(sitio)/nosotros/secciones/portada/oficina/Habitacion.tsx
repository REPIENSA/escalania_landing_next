import { coloresIlustracion as ci } from '@/ui/tema/colores';
import { ALTO_PARED, LOSETA, LOSETAS, piso, puntos, type Punto } from './geometria';
import { CONTORNO } from './trazos';

/** Las mismas esquinas, a la altura del techo. */
const subir = ([x, y]: Punto): Punto => [x, y - ALTO_PARED];

/** Dónde caen las líneas de la retícula, entre loseta y loseta. */
const RETICULA = Array.from({ length: LOSETAS - 1 }, (_, k) => (k + 1) * LOSETA);

/** Las dos paredes, el piso y su retícula de losetas, todo con el mismo contorno fino. */
export function Habitacion() {
    const [fondo, derecha, frente, izquierda] = [piso(0, 0), piso(1, 0), piso(1, 1), piso(0, 1)];

    return (
        <g>
            <polygon points={puntos(izquierda, subir(izquierda), subir(fondo), fondo)} fill={ci.muroIzquierdo} {...CONTORNO} />
            <polygon points={puntos(fondo, subir(fondo), subir(derecha), derecha)} fill={ci.muroDerecho} {...CONTORNO} />
            <polygon points={puntos(fondo, derecha, frente, izquierda)} fill={ci.piso} {...CONTORNO} />
            <g {...CONTORNO}>
                {RETICULA.map((f) => {
                    const [a, b, c, d] = [piso(f, 0), piso(f, 1), piso(0, f), piso(1, f)];
                    return (
                        <g key={f}>
                            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
                            <line x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} />
                        </g>
                    );
                })}
            </g>
        </g>
    );
}
