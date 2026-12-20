import { Box } from '@mui/material';
import { CapturaCorreo } from '@/ui/componentes/capturas/CapturaCorreo';
import { tamanos } from '@/ui/tema/tamanos';
import { CapturaReunion } from './CapturaReunion';
import { Conector, RETRASO_SEGUNDO_CONECTOR_S } from '@/ui/componentes/capturas/Conector';
import { CORREO_ENVIADO, CORREO_RESPUESTA, ETIQUETA_CONVERSACION } from './conversacion.data';

/**
 * Bajo la portada, en blanco, ocupa el lugar de la cinta de Fábrica de
 * Reels: lo que compra el cliente contado en tres capturas. El correo sale,
 * Andrea responde y acepta la reunión. Un punto rosa cruza de una a otra,
 * primero un tramo y después el siguiente, como la conversación.
 */
export function Conversacion() {
    const { cuerpo: cuerpoEnviado, ...enviado } = CORREO_ENVIADO;
    const { cuerpo: cuerpoRespuesta, ...respuesta } = CORREO_RESPUESTA;

    return (
        <Box
            component="section"
            aria-label={ETIQUETA_CONVERSACION}
            sx={{ bgcolor: 'escalania.fondoClaro', color: 'escalania.textoSobreClaro', py: { xs: 8, md: 12 }, px: tamanos.margenLateral }}
        >
            <Box sx={{ maxWidth: tamanos.anchoMaximo, mx: 'auto' }}>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: 'minmax(0, 440px)', lg: 'minmax(0, 1fr) 72px minmax(0, 1fr) 72px minmax(0, 0.85fr)' },
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <Box className="captura" sx={{ mt: { lg: -4 } }}>
                        <CapturaCorreo {...enviado} retrasoS={0}>
                            {cuerpoEnviado}
                        </CapturaCorreo>
                    </Box>
                    <Conector />
                    <Box className="captura" sx={{ mt: { lg: 6 } }}>
                        <CapturaCorreo {...respuesta} retrasoS={1.2}>
                            {cuerpoRespuesta}
                        </CapturaCorreo>
                    </Box>
                    <Conector retrasoS={RETRASO_SEGUNDO_CONECTOR_S} />
                    <Box className="captura" sx={{ mt: { lg: -2 } }}>
                        <CapturaReunion retrasoS={2.4} />
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
