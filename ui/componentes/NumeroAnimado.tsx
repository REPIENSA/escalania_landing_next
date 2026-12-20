'use client';

import { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { visuallyHidden } from '@mui/utils';

interface PropsNumeroAnimado {
    numero: number;
    prefijo?: string;
    sufijo?: string;
}

const DURACION_MS = 1600;

/** Arranca rápido y frena al llegar. */
function frenar(t: number) {
    return 1 - Math.pow(1 - t, 3);
}

/**
 * Cuenta de 0 al número la primera vez que entra en pantalla. El HTML ya trae
 * el número final (lo leen Google y los lectores de pantalla), y quien pide
 * menos movimiento lo ve quieto.
 */
export function NumeroAnimado({ numero, prefijo = '', sufijo = '' }: PropsNumeroAnimado) {
    const ref = useRef<HTMLSpanElement>(null);
    const [valor, setValor] = useState(numero);

    useEffect(() => {
        const elemento = ref.current;
        if (!elemento || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let cuadro = 0;
        const observador = new IntersectionObserver(
            ([entrada]) => {
                // Mientras no se ve, espera en 0; al entrar, cuenta una sola vez.
                if (!entrada.isIntersecting) {
                    setValor(0);
                    return;
                }
                observador.disconnect();
                const inicio = performance.now();
                const avanzar = (ahora: number) => {
                    const t = Math.min((ahora - inicio) / DURACION_MS, 1);
                    setValor(Math.round(frenar(t) * numero));
                    if (t < 1) cuadro = requestAnimationFrame(avanzar);
                };
                cuadro = requestAnimationFrame(avanzar);
            },
            { threshold: 0.6 },
        );

        observador.observe(elemento);

        return () => {
            observador.disconnect();
            cancelAnimationFrame(cuadro);
        };
    }, [numero]);

    const texto = `${prefijo}${numero}${sufijo}`;
    return (
        <span ref={ref}>
            <span aria-hidden="true">{`${prefijo}${valor}${sufijo}`}</span>
            <Box component="span" sx={visuallyHidden}>
                {texto}
            </Box>
        </span>
    );
}
