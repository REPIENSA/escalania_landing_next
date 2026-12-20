import { Box, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { NumeroAnimado } from '@/ui/componentes/NumeroAnimado';
import { CIFRAS_TRAYECTORIA, TRAYECTORIA_TITULO } from './trayectoria.data';

/**
 * Trayectoria: cuatro cifras reales, grandes y en fila, cada una entre dos
 * líneas finas de acento (rosa arriba y verde abajo, o al revés). En tablet van de dos en dos y en móvil, una debajo de otra.
 */
export function Trayectoria() {
    return (
        <Seccion tono="claro" ariaLabel={TRAYECTORIA_TITULO}>
            <EncabezadoSeccion titulo={TRAYECTORIA_TITULO} tono="claro" />

            <Box
                component="ul"
                sx={{
                    listStyle: 'none',
                    m: 0,
                    p: 0,
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
                    columnGap: 4,
                    rowGap: 5,
                }}
            >
                {CIFRAS_TRAYECTORIA.map(({ id, numero, prefijo, sufijo, descripcion }, indice) => (
                    <Box
                        component="li"
                        key={id}
                        sx={{
                            py: 3,
                            // Sanguchito: línea fina arriba y abajo, de acentos contrarios.
                            // Una cifra va rosa arriba y verde abajo; la siguiente, al revés.
                            borderTop: '1px solid',
                            borderBottom: '1px solid',
                            borderTopColor: indice % 2 === 0 ? 'escalania.acentoRosa' : 'escalania.acentoVerde',
                            borderBottomColor: indice % 2 === 0 ? 'escalania.acentoVerde' : 'escalania.acentoRosa',
                        }}
                    >
                        {/* El titular gigante, para que la cifra se lea desde lejos. */}
                        <Typography variant="titular" component="p" sx={{ fontWeight: 900, fontVariantNumeric: 'tabular-nums' }}>
                            <NumeroAnimado numero={numero} prefijo={prefijo} sufijo={sufijo} />
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 1.5, maxWidth: 260 }}>
                            {descripcion}
                        </Typography>
                    </Box>
                ))}
            </Box>

        </Seccion>
    );
}
