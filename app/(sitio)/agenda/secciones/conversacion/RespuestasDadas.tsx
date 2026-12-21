import { Box, Button, Typography } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { colorBorde } from '@/ui/componentes/Seccion';
import { tamanos } from '@/ui/tema/tamanos';
import { TEXTOS } from './conversacion.data';

interface PropsRespuestasDadas {
    respuestas: string[];
    /** Vuelve a la pregunta anterior. */
    onVolver: () => void;
}

/** Lo que la persona ya respondió, en filas como las de la primera lista, y cómo volver atrás para cambiarlo. */
export function RespuestasDadas({ respuestas, onVolver }: PropsRespuestasDadas) {
    return (
        <Box>
            {/* El margen negativo alinea la flecha con el borde del cuadro. */}
            <Button variant="text" startIcon={<ArrowBackRoundedIcon />} onClick={onVolver} sx={{ ml: '-0.5rem', mb: 0.5 }}>
                {TEXTOS.cambiar}
            </Button>
            <Box
                component="ul"
                sx={{
                    listStyle: 'none',
                    m: 0,
                    p: 0,
                    borderRadius: tamanos.radios.tarjeta,
                    bgcolor: 'escalania.fondoClaro',
                    color: 'escalania.textoSobreClaro',
                }}
            >
                {respuestas.map((respuesta, indice) => (
                    <Box
                        component="li"
                        key={indice}
                        sx={{
                            px: { xs: 2, md: 3 },
                            py: 1.25,
                            '&:not(:first-of-type)': { borderTop: '1px solid', borderColor: colorBorde('claro') },
                        }}
                    >
                        <Typography variant="h6" component="span" sx={{ fontWeight: 500, whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
                            {respuesta}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
