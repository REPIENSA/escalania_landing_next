'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { tamanos } from '@/ui/tema/tamanos';
import { animacionEnviar } from '@/ui/tema/movimiento';

interface PropsTurno {
    pregunta: string;
    /** Qué tiene que hacer, dicho sin vueltas. */
    instruccion?: string;
    /** Lleva el foco a la pregunta al aparecer, para que quien usa teclado o lector de pantalla siga el hilo. */
    enfocar: boolean;
    /** Cuadro con la mitad de aire, para los pasos que solo tienen campos por llenar. */
    compacto?: boolean;
    /** Lo que se responde, dentro del cuadro blanco. */
    children: ReactNode;
}

/** Un turno de la conversación: la pregunta, qué hacer y el cuadro donde se responde. */
export function Turno({ pregunta, instruccion, enfocar, compacto = false, children }: PropsTurno) {
    const titulo = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (enfocar) titulo.current?.focus({ preventScroll: true });
    }, [enfocar]);

    return (
        <Box>
            <Typography
                ref={titulo}
                tabIndex={-1}
                variant="h3"
                component="h2"
                sx={{ outline: 'none', textWrap: 'balance' }}
            >
                {pregunta}
            </Typography>
            {instruccion && (
                <Typography variant="h5" component="p" sx={{ mt: 1, fontWeight: 400 }}>
                    {instruccion}
                </Typography>
            )}
            <Box
                sx={{
                    mt: { xs: 2.5, md: 3 },
                    px: compacto ? { xs: 2, md: 3 } : { xs: 2.5, md: 6 },
                    py: compacto ? { xs: 2, md: 3 } : { xs: 4, md: 6 },
                    borderRadius: tamanos.radios.tarjeta,
                    bgcolor: 'escalania.fondoClaro',
                    color: 'escalania.textoSobreClaro',
                    ...animacionEnviar,
                }}
            >
                {children}
            </Box>
        </Box>
    );
}
