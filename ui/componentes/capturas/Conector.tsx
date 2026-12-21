import { Box } from '@mui/material';
import { FlechaViva } from '@/ui/componentes/FlechaViva';

const GROSOR = 2;
/** Cada cuánto sale el punto: cruza en la mitad del ciclo y descansa en la otra mitad. */
const CICLO_S = 4.8;

/**
 * La línea que une dos capturas, con un bocado negro que la recorre y una flecha
 * al final. En escritorio va de izquierda a derecha; en móvil, hacia abajo.
 */
export function Conector() {
    return (
        <Box sx={{ display: 'grid', placeItems: 'center', py: { xs: 2, lg: 0 } }}>
            <FlechaViva
                horizontalDesde="lg"
                fondo="claro"
                duracionS={CICLO_S}
                relevo
                sx={{
                    position: 'relative',
                    width: { xs: GROSOR, lg: '100%' },
                    height: { xs: 56, lg: GROSOR },
                }}
            />
        </Box>
    );
}
