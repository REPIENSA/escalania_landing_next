'use client';

import { useEffect, useRef } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { EventoMetaPixel } from '@/ui/componentes/metaPixel/EventoMetaPixel';
import { CONFIRMACION } from './formulario.data';

/** Lo que reemplaza al formulario cuando llegó bien: qué pasa ahora. Llegar aquí es la conversión. */
export function Confirmacion({ nombre }: { nombre: string }) {
    const { titulo, texto, whatsapp, inicio } = CONFIRMACION;

    // El foco pasa al título, para que quien usa teclado o lector de pantalla sepa que ya se envió.
    const encabezado = useRef<HTMLHeadingElement>(null);
    useEffect(() => {
        encabezado.current?.focus({ preventScroll: true });
    }, []);

    return (
        <Box sx={{ display: 'grid', gap: 3 }}>
            <EventoMetaPixel evento="Lead" />
            <Box>
                <Typography ref={encabezado} tabIndex={-1} variant="h3" component="h2" sx={{ outline: 'none' }}>
                    {titulo(nombre)}
                </Typography>
                <Typography variant="body1" sx={{ mt: 1.5 }}>
                    {texto}
                </Typography>
            </Box>
            <Box sx={{ display: 'grid', gap: 1.5 }}>
                <Button href={whatsapp.href} target="_blank" rel="noopener" size="large">
                    {whatsapp.etiqueta}
                </Button>
                <Button href={inicio.href} variant="outlined" size="large">
                    {inicio.etiqueta}
                </Button>
            </Box>
        </Box>
    );
}
