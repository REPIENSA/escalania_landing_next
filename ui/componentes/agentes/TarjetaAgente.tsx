import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { colorSecundario } from '@/ui/componentes/Seccion';
import { colorAcento, type Acento } from '@/ui/componentes/servicio/acento';
import { tamanos } from '@/ui/tema/tamanos';
import { curvaSuave, rebote } from '@/ui/tema/movimiento';
import { CaraAgente, type IdCara } from './CaraAgente';

interface PropsTarjetaAgente {
    id: IdCara;
    nombre: string;
    rol: string;
    texto: string;
    acento: Acento;
    /**
     * Para dos tarjetas por fila: letra y aire más grandes. Sin ella, la
     * tarjeta va compacta, para cuatro por fila.
     */
    amplia?: boolean;
    /** La captura de lo que deja hecho el agente. */
    children: ReactNode;
}

/**
 * Un agente sobre una sección negra: arriba, la captura de lo que deja
 * hecho; abajo, su cara, su nombre, su rol en el color de su acento y qué
 * hace. Al pasar el mouse la tarjeta sube un poco, el borde se enciende con
 * el acento y la cara rebota.
 */
export function TarjetaAgente({ id, nombre, rol, texto, acento, amplia = false, children }: PropsTarjetaAgente) {
    const color = colorAcento(acento);

    return (
        <Box
            component="article"
            sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: tamanos.radios.tarjeta,
                border: '1px solid',
                borderColor: 'escalania.bordeSobreOscuro',
                overflow: 'hidden',
                transition: `transform 0.5s ${curvaSuave}, border-color 0.5s ${curvaSuave}`,
                '@media (hover: hover)': {
                    '&:hover': { transform: 'translateY(-6px)', borderColor: color },
                    '&:hover .cara-agente': rebote,
                },
                '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
            }}
        >
            {/* Alto fijo, igual en todas, para que lo de abajo quede alineado. */}
            <Box
                aria-hidden="true"
                sx={{
                    height: amplia ? 230 : 210,
                    display: 'grid',
                    alignContent: 'center',
                    p: amplia ? { xs: 2.5, md: 4 } : 2.5,
                    bgcolor: 'escalania.superficieOscura',
                }}
            >
                {children}
            </Box>

            <Box sx={{ p: amplia ? { xs: 3, md: 4 } : 3 }}>
                <CaraAgente id={id} acento={acento} className="cara-agente" />
                <Typography variant={amplia ? 'h3' : 'h4'} component="h3" sx={{ mt: 2.5 }}>
                    {nombre}
                </Typography>
                <Typography variant="body2" sx={{ color }}>
                    {rol}
                </Typography>
                <Typography variant={amplia ? 'body1' : 'body2'} sx={{ mt: 1.5, fontWeight: 300, color: colorSecundario('oscuro') }}>
                    {texto}
                </Typography>
            </Box>
        </Box>
    );
}
