import { Box, Typography } from '@mui/material';
import { tamanos } from '@/ui/tema/tamanos';
import { curvaSuave } from '@/ui/tema/movimiento';

interface PropsPasos {
    /** El paso en curso, desde 1. Uno mayor al total los pinta todos. */
    actual: number;
    total: number;
}

/** "Paso 1", "Paso 2"…: una barra por paso, de color los que ya avanzó y el actual, y gris los que faltan. */
export function Pasos({ actual, total }: PropsPasos) {
    return (
        <Box
            component="ol"
            aria-label="Avance"
            sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: `repeat(${total}, 1fr)`, gap: { xs: 1, md: 1.5 } }}
        >
            {Array.from({ length: total }, (_, indice) => indice + 1).map((paso) => {
                const alcanzado = paso <= actual;
                return (
                    <Box component="li" key={paso} aria-current={paso === actual ? 'step' : undefined}>
                        <Box
                            sx={{
                                height: 8,
                                borderRadius: tamanos.radios.boton,
                                bgcolor: alcanzado ? 'escalania.acentoVerde' : 'escalania.superficieOscura',
                                transition: `background-color 0.4s ${curvaSuave}`,
                            }}
                        />
                        <Typography
                            variant="h4"
                            component="span"
                            sx={{
                                display: 'block',
                                mt: 1.25,
                                color: alcanzado ? 'escalania.acentoVerde' : 'escalania.textoSecundarioSobreOscuro',
                            }}
                        >
                            Paso {paso}
                        </Typography>
                    </Box>
                );
            })}
        </Box>
    );
}
