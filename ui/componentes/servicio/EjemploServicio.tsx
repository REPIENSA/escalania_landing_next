import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import type { SvgIconComponent } from '@mui/icons-material';
import { colorSecundario } from '@/ui/componentes/Seccion';
import { colorAcento, colorSobreAcento, type Acento } from './acento';
import { tamanos } from '@/ui/tema/tamanos';

const medidas = tamanos.ejemploServicio;

/** El título corto y la línea que explican una escena, encima de su captura. */
export function LeyendaEscena({ titulo, texto }: { titulo: string; texto: string }) {
    return (
        <Box sx={{ mb: { xs: 3, md: 4 } }}>
            <Typography variant="h4" component="h2">
                {titulo}
            </Typography>
            <Typography variant="body1" sx={{ mt: 1, color: colorSecundario('claro') }}>
                {texto}
            </Typography>
        </Box>
    );
}

interface PropsEjemploServicio {
    /** Nombre accesible de la sección. */
    etiqueta: string;
    /** "Te damos un ejemplo.", en estilo h3. */
    encabezado: string;
    /** El texto del recuadro negro: pone al visitante en el lugar del cliente. */
    caso: string;
    Icono: SvgIconComponent;
    acento: Acento;
    /**
     * Las escenas. Cada pieza se ubica con `gridArea`: t1 y m1 (leyenda y
     * captura de la primera), c (la flecha), t2 y m2 (la segunda).
     */
    children: ReactNode;
}

/**
 * Bajo la portada de un equipo, en blanco: un caso concreto que se entiende
 * sin saber nada de Escalania. Arriba, el encabezado y el recuadro negro con
 * el caso; debajo, dos escenas lado a lado con una flecha entre ellas (en
 * móvil, una debajo de la otra).
 */
export function EjemploServicio({ etiqueta, encabezado, caso, Icono, acento, children }: PropsEjemploServicio) {
    return (
        <Box
            component="section"
            aria-label={etiqueta}
            sx={{ bgcolor: 'escalania.fondoClaro', color: 'escalania.textoSobreClaro', py: { xs: 8, md: 12 }, px: tamanos.margenLateral }}
        >
            <Box
                sx={{
                    maxWidth: tamanos.anchoMaximo * medidas.anchoRelativo,
                    mx: 'auto',
                    display: 'grid',
                    gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: `minmax(0, 1fr) ${medidas.columnaConector}px minmax(0, 1fr)` },
                    gridTemplateAreas: { xs: '"h" "e" "t1" "m1" "c" "t2" "m2"', lg: '"h h h" "e e e" "t1 . t2" "m1 c m2"' },
                }}
            >
                <Typography variant="h3" component="p" sx={{ gridArea: 'h' }}>
                    {encabezado}
                </Typography>

                <Box
                    sx={{
                        gridArea: 'e',
                        display: 'flex',
                        alignItems: 'center',
                        gap: { xs: 2, md: 3 },
                        p: { xs: 2.5, md: 3.5 },
                        mt: { xs: 2, md: 3 },
                        mb: { xs: 6, md: 8 },
                        borderRadius: tamanos.radios.tarjeta,
                        bgcolor: 'escalania.fondoOscuro',
                        color: 'escalania.textoSobreOscuro',
                    }}
                >
                    <Box
                        sx={{
                            width: medidas.iconoCaso.caja,
                            height: medidas.iconoCaso.caja,
                            flexShrink: 0,
                            borderRadius: '50%',
                            display: 'grid',
                            placeItems: 'center',
                            bgcolor: colorAcento(acento),
                            color: colorSobreAcento(acento),
                        }}
                    >
                        <Icono sx={{ fontSize: medidas.iconoCaso.glifo }} />
                    </Box>
                    <Typography variant="h5" component="p" sx={{ fontWeight: 400 }}>
                        {caso}
                    </Typography>
                </Box>

                {children}
            </Box>
        </Box>
    );
}
