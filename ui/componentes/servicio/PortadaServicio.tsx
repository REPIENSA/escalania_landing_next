import type { ReactNode } from 'react';
import { Box, Button, Typography } from '@mui/material';
import type { SvgIconComponent } from '@mui/icons-material';
import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import { Seccion } from '@/ui/componentes/Seccion';
import { ACCION_DEMO, enlaceDemo } from '@/ui/componentes/acciones.data';
import { colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import type { Acento } from './acento';

interface PropsPortadaServicio {
    /** El equipo de la página: la demo se abre con su mensaje ya elegido. */
    interes: IdInteres;
    acento: Acento;
    /** Ícono del producto, junto a su nombre. */
    Icono: SvgIconComponent;
    producto: string;
    titular: string;
    bajada: string;
    /** Lo que va justo debajo, ya en blanco: la cinta de Reels o la conversación de Caza Clientes. */
    children?: ReactNode;
}

/**
 * Portada de una página de servicio, en el color del servicio y pensada para
 * quien llega sin saber nada de Escalania. Arriba, el nombre del producto
 * como marca, para que el cliente lo recuerde y lo pida. Debajo, uno tras
 * otro: titular, bajada y la demo; los textos a todo el ancho y el botón a
 * su medida.
 */
export function PortadaServicio({ interes, acento, Icono, producto, titular, bajada, children }: PropsPortadaServicio) {
    return (
        <>
            <Seccion tono={acento} sx={{ pt: { xs: 6, md: 10 } }}>
                {/* El nombre del producto, como marca: ícono de app y nombre, en letra normal. */}
                <Box sx={{ mb: { xs: 2, md: 3 }, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                        aria-hidden="true"
                        sx={{
                            width: 44,
                            height: 44,
                            borderRadius: tamanos.radios.icono,
                            display: 'grid',
                            placeItems: 'center',
                            bgcolor: 'escalania.fondoOscuro',
                            color: 'escalania.textoSobreOscuro',
                        }}
                    >
                        <Icono sx={{ fontSize: 24 }} />
                    </Box>
                    <Typography variant="h4" component="p">
                        {producto}
                    </Typography>
                </Box>

                <Typography variant="titular" component="h1" sx={{ fontWeight: 700 }}>
                    {titular}
                </Typography>

                <Typography variant="h4" component="p" sx={{ mt: { xs: 3, md: 4 }, fontWeight: 400 }}>
                    {bajada}
                </Typography>

                {/* Negro sobre el acento; al pasar el mouse se llena de blanco. */}
                <Button href={enlaceDemo(interes)} size="large" sx={{ mt: { xs: 4, md: 5 }, '--relleno': colores.fondoClaro }}>
                    {ACCION_DEMO.etiqueta}
                </Button>
            </Seccion>

            {children}
        </>
    );
}
