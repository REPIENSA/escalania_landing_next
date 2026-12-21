import { Box } from '@mui/material';
import { animacionEstrella } from '@/ui/tema/movimiento';

/** Estrella de cinco puntas, dibujada con un recorte. */
const ESTRELLA = 'polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';

/** Hacia dónde sale cada estrellita (en px), su tamaño y su acento. */
const ESTRELLAS = [
    { dx: 44, dy: -60, tamano: 22, acento: 'escalania.acentoRosa' },
    { dx: 78, dy: -16, tamano: 16, acento: 'escalania.acentoVerde' },
    { dx: 58, dy: 40, tamano: 18, acento: 'escalania.acentoRosa' },
    { dx: 10, dy: -80, tamano: 13, acento: 'escalania.acentoVerde' },
    { dx: 92, dy: -54, tamano: 12, acento: 'escalania.acentoRosa' },
    { dx: 20, dy: 58, tamano: 13, acento: 'escalania.acentoVerde' },
    { dx: 100, dy: 14, tamano: 10, acento: 'escalania.acentoVerde' },
];

/**
 * Un puñado de estrellitas rosas y verdes que saltan desde la punta de una
 * cifra y se apagan. Va dentro de un contenedor con `position: relative`.
 */
export function EstallidoEstrellas() {
    return (
        <Box component="span" aria-hidden="true" sx={{ position: 'absolute', right: 0, top: '40%', width: 0, height: 0 }}>
            {ESTRELLAS.map(({ dx, dy, tamano, acento }, indice) => (
                <Box
                    key={indice}
                    component="span"
                    sx={{
                        position: 'absolute',
                        display: 'block',
                        width: tamano,
                        height: tamano,
                        bgcolor: acento,
                        clipPath: ESTRELLA,
                        '--dx': `${dx}px`,
                        '--dy': `${dy}px`,
                        ...animacionEstrella(indice * 0.04),
                    }}
                />
            ))}
        </Box>
    );
}
