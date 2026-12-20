import { Box } from '@mui/material';
import { CapturaResena } from '@/ui/componentes/capturas/CapturaResena';
import { Conector, RETRASO_SEGUNDO_CONECTOR_S } from '@/ui/componentes/capturas/Conector';
import { tamanos } from '@/ui/tema/tamanos';
import { CapturaAlerta } from './CapturaAlerta';
import { ETIQUETA_RESCATE, RESENA_MALA, RESENA_RESPONDIDA } from './rescate.data';

/**
 * Bajo la portada, en blanco, el equipo trabajando en tres capturas: entra
 * una reseña mala, el gerente aprueba la respuesta desde su WhatsApp y queda
 * publicada. Un punto rosa pasa de una a otra, como en Caza Clientes.
 */
export function Rescate() {
    return (
        <Box
            component="section"
            aria-label={ETIQUETA_RESCATE}
            sx={{ bgcolor: 'escalania.fondoClaro', color: 'escalania.textoSobreClaro', py: { xs: 8, md: 12 }, px: tamanos.margenLateral }}
        >
            <Box
                sx={{
                    maxWidth: tamanos.anchoMaximo,
                    mx: 'auto',
                    display: 'grid',
                    gridTemplateColumns: { xs: 'minmax(0, 440px)', lg: 'minmax(0, 0.9fr) 72px minmax(0, 1.05fr) 72px minmax(0, 1fr)' },
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <CapturaResena {...RESENA_MALA} retrasoS={0} />
                <Conector />
                <CapturaAlerta retrasoS={1.2} />
                <Conector retrasoS={RETRASO_SEGUNDO_CONECTOR_S} />
                <CapturaResena {...RESENA_RESPONDIDA} retrasoS={2.4} />
            </Box>
        </Box>
    );
}
