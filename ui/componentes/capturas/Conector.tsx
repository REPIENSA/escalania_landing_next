import { Box } from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import SouthRoundedIcon from '@mui/icons-material/SouthRounded';
import { animacionRelevo } from '@/ui/tema/movimiento';

const GROSOR = 2;
/** Lo que tarda el punto en cruzar un conector. El ciclo dura el doble: cruza uno y después el otro. */
const DURACION_S = 2.4;

interface PropsConector {
    /** Segundos de espera antes de salir: el segundo conector arranca cuando llega el primero. */
    retrasoS?: number;
}

/**
 * La línea que une dos capturas, con un punto rosa que la cruza y una flecha
 * al final. En escritorio va de izquierda a derecha; en móvil, hacia abajo.
 */
export function Conector({ retrasoS = 0 }: PropsConector) {
    return (
        <Box sx={{ display: 'grid', placeItems: 'center', py: { xs: 2, lg: 0 } }}>
            <Box
                aria-hidden="true"
                sx={{
                    position: 'relative',
                    bgcolor: 'escalania.textoSobreClaro',
                    width: { xs: GROSOR, lg: '100%' },
                    height: { xs: 56, lg: GROSOR },
                }}
            >
                <Box
                    sx={{
                        position: 'absolute',
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        bgcolor: 'escalania.acentoRosa',
                        top: { xs: 0, lg: '50%' },
                        left: { xs: '50%', lg: 0 },
                        transform: 'translate(-50%, -50%)',
                        ...animacionRelevo('y', DURACION_S * 2, retrasoS),
                        '@media (min-width: 1200px)': animacionRelevo('x', DURACION_S * 2, retrasoS),
                    }}
                />
                <Box
                    sx={{
                        position: 'absolute',
                        display: 'flex',
                        color: 'escalania.textoSobreClaro',
                        right: { lg: -12 },
                        top: { lg: -11 },
                        bottom: { xs: -12, lg: 'auto' },
                        left: { xs: -11, lg: 'auto' },
                    }}
                >
                    <EastRoundedIcon sx={{ display: { xs: 'none', lg: 'block' } }} />
                    <SouthRoundedIcon sx={{ display: { xs: 'block', lg: 'none' } }} />
                </Box>
            </Box>
        </Box>
    );
}

export const RETRASO_SEGUNDO_CONECTOR_S = DURACION_S;
