import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { tamanos } from '@/ui/tema/tamanos';
import { sombras } from '@/ui/tema/colores';
import { animacionFlotar } from '@/ui/tema/movimiento';

/** Props comunes de cada captura. */
export interface PropsCaptura {
    /** Desfase de la flotación, en segundos, para que no suban todas juntas. */
    retrasoS?: number;
}

interface PropsMarcoCaptura extends PropsCaptura {
    /** Sin contenido, queda la captura en blanco. */
    children?: ReactNode;
    sx?: SxProps<Theme>;
}

/**
 * Marco de una captura flotante: superficie clara, esquinas redondeadas y una
 * sombra suave debajo. Es el único lugar del sitio con sombra.
 */
export function MarcoCaptura({ children, retrasoS = 0, sx }: PropsMarcoCaptura) {
    return (
        <Box
            aria-hidden="true"
            sx={[
                {
                    bgcolor: 'escalania.fondoClaro',
                    color: 'escalania.textoSobreClaro',
                    borderRadius: tamanos.radios.captura,
                    overflow: 'hidden',
                    boxShadow: sombras.captura,
                    fontSize: tamanos.textoCaptura.base,
                    lineHeight: 1.4,
                    ...animacionFlotar(retrasoS),
                },
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
        >
            {children}
        </Box>
    );
}
