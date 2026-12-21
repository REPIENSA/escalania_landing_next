'use client';

import { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { colores } from '@/ui/tema/colores';

/**
 * Trazo de electrocardiograma detrás de las capturas: las oficinas están
 * vivas. Una línea tenue a la mitad de la altura de las capturas, que cruza
 * la pantalla de lado a lado, y un pulso verde que la recorre cada 5 segundos.
 *
 * Los latidos caen justo en los huecos entre capturas y en los márgenes, que
 * es donde la línea se ve. Para eso se mide dónde quedó cada captura, y se
 * vuelve a medir cuando cambia el tamaño. En móvil las capturas se deslizan
 * de lado, y los latidos se mueven con ellas. Los extremos se desvanecen.
 */

const BASE = 'rgba(255, 255, 255, 0.16)';
const CICLO = 'escalania-pulso 5s cubic-bezier(0.45, 0, 0.55, 1) infinite';
/** Lo más alto que sube un latido. El ancho es fijo, unos 16 px, para caber en el hueco entre capturas. */
const ALTO_LATIDO = { movil: 34, escritorio: 54 };

interface Trazo {
    /** Dónde empieza la línea respecto del contenedor: el borde izquierdo de la pantalla. */
    izquierda: number;
    ancho: number;
    alto: number;
    d: string;
}

/** Un latido estrecho centrado en x. */
function latido(x: number, y: number, a: number) {
    return `L${x - 9},${y} L${x - 5},${y + a * 0.15} L${x - 1},${y - a} L${x + 3},${y + a * 0.4} L${x + 7},${y}`;
}

function medir(contenedor: HTMLElement): Trazo | null {
    const grilla = contenedor.querySelector<HTMLElement>('[data-capturas]');
    if (!grilla) return null;
    const capturas = [...grilla.children]
        .map((c) => c as HTMLElement)
        .filter((c) => c.offsetWidth > 0)
        .sort((a, b) => a.offsetLeft - b.offsetLeft);
    if (capturas.length === 0) return null;

    const caja = contenedor.getBoundingClientRect();
    const izquierda = -caja.left;
    const ancho = document.documentElement.clientWidth;
    const alto = contenedor.offsetHeight;
    // Posiciones en el sistema de la línea, que arranca en el borde de la pantalla.
    const x = (dentro: number) => dentro + caja.left;
    // Dónde empieza la fila de capturas, descontando lo que se deslizó en móvil.
    const inicio = grilla.offsetLeft - grilla.scrollLeft;

    const arriba = Math.min(...capturas.map((c) => grilla.offsetTop + c.offsetTop));
    const abajo = Math.max(...capturas.map((c) => grilla.offsetTop + c.offsetTop + c.offsetHeight));
    const y = Math.round((arriba + abajo) / 2);

    const primera = capturas[0];
    const ultima = capturas[capturas.length - 1];
    const margenIzq = x(inicio + primera.offsetLeft);
    const margenDer = ancho - x(inicio + ultima.offsetLeft + ultima.offsetWidth);

    const latidos: number[] = [];
    if (margenIzq >= 24) latidos.push(margenIzq / 2);
    for (let i = 1; i < capturas.length; i++) {
        const fin = inicio + capturas[i - 1].offsetLeft + capturas[i - 1].offsetWidth;
        latidos.push(x((fin + inicio + capturas[i].offsetLeft) / 2));
    }
    if (margenDer >= 24) latidos.push(ancho - margenDer / 2);

    const a = ancho < 900 ? ALTO_LATIDO.movil : ALTO_LATIDO.escritorio;
    const d = `M0,${y} ${latidos.map((lx) => latido(Math.round(lx), y, a)).join(' ')} L${ancho},${y}`;
    return { izquierda, ancho, alto, d };
}

export function LineaVida() {
    const ref = useRef<HTMLDivElement>(null);
    const [trazo, setTrazo] = useState<Trazo | null>(null);

    useEffect(() => {
        const contenedor = ref.current?.parentElement;
        if (!contenedor) return;
        const grilla = contenedor.querySelector<HTMLElement>('[data-capturas]');
        let cuadro = 0;
        // Una medición por cuadro, aunque el deslizamiento dispare muchos eventos.
        const actualizar = () => {
            cancelAnimationFrame(cuadro);
            cuadro = requestAnimationFrame(() => setTrazo(medir(contenedor)));
        };
        actualizar();
        const observador = new ResizeObserver(actualizar);
        observador.observe(contenedor);
        grilla?.addEventListener('scroll', actualizar, { passive: true });
        return () => {
            cancelAnimationFrame(cuadro);
            observador.disconnect();
            grilla?.removeEventListener('scroll', actualizar);
        };
    }, []);

    return (
        <Box ref={ref} aria-hidden="true" sx={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {trazo && (
                <Box
                    component="svg"
                    width={trazo.ancho}
                    height={trazo.alto}
                    viewBox={`0 0 ${trazo.ancho} ${trazo.alto}`}
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: trazo.izquierda,
                        display: 'block',
                        maskImage: 'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)',
                    }}
                >
                    <path d={trazo.d} fill="none" stroke={BASE} strokeWidth={1.5} strokeLinejoin="round" />
                    <Box
                        component="path"
                        d={trazo.d}
                        pathLength={100}
                        fill="none"
                        stroke={colores.acentoVerde}
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        sx={{
                            strokeDasharray: '10 200',
                            strokeDashoffset: 12,
                            animation: CICLO,
                            '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 0 },
                        }}
                    />
                </Box>
            )}
        </Box>
    );
}
