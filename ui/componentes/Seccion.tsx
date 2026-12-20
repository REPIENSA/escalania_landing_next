import type { ReactNode } from 'react';
import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { tamanos } from '@/ui/tema/tamanos';

/**
 * `verde` y `rosa` son solo para la portada de las páginas de servicio, a
 * pedido de Paul: Fábrica de Reels en verde y Caza Clientes en rosa.
 * Llevan texto negro, como `claro`.
 */
export type TonoSeccion = 'oscuro' | 'claro' | 'verde' | 'rosa';

interface PropsSeccion {
    children: ReactNode;
    /** Negro con texto blanco, o blanco con texto negro. Las secciones se alternan. Verde, solo en portadas de servicio. */
    tono: TonoSeccion;
    /** Ancla para enlazar a la sección (`#diagnostico`). */
    id?: string;
    /** Etiqueta accesible si la sección no tiene un título visible. */
    ariaLabel?: string;
    /** Ajustes puntuales del contenedor exterior, como quitar el espacio de arriba. */
    sx?: SxProps<Theme>;
}

const ESTILOS_POR_TONO = {
    oscuro: { bgcolor: 'escalania.fondoOscuro', color: 'escalania.textoSobreOscuro' },
    claro: { bgcolor: 'escalania.fondoClaro', color: 'escalania.textoSobreClaro' },
    verde: { bgcolor: 'escalania.acentoVerde', color: 'escalania.textoSobreClaro' },
    rosa: { bgcolor: 'escalania.acentoRosa', color: 'escalania.textoSobreClaro' },
} as const;

/**
 * Bloque de página: pone el fondo, el color del texto, el espacio vertical,
 * los márgenes laterales y el ancho máximo. Cada sección del sitio arranca con
 * uno de estos para que todas respiren igual.
 */
export function Seccion({ children, tono, id, ariaLabel, sx }: PropsSeccion) {
    return (
        <Box
            component="section"
            id={id}
            aria-label={ariaLabel}
            data-tono={tono}
            sx={[
                {
                    ...ESTILOS_POR_TONO[tono],
                    py: tamanos.espacioSeccion,
                    px: tamanos.margenLateral,
                    position: 'relative',
                    // Al saltar a un ancla, la sección queda bajo el header fijo y no detrás.
                    scrollMarginTop: tamanos.altoHeader,
                },
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
        >
            <Box sx={{ maxWidth: tamanos.anchoMaximo, mx: 'auto' }}>{children}</Box>
        </Box>
    );
}

/**
 * Color de texto secundario según el tono de la sección. Sobre negro el texto
 * va blanco puro, sin gris; sobre blanco queda en gris oscuro.
 */
export function colorSecundario(tono: TonoSeccion) {
    if (tono === 'oscuro') return 'escalania.textoSobreOscuro';
    // Sobre verde o rosa el gris se ensucia: el texto va negro.
    if (tono === 'verde' || tono === 'rosa') return 'escalania.textoSobreClaro';
    return 'escalania.textoSecundarioSobreClaro';
}

/** Color de borde fino según el tono de la sección. */
export function colorBorde(tono: TonoSeccion) {
    return tono === 'oscuro' ? 'escalania.bordeSobreOscuro' : 'escalania.bordeSobreClaro';
}
