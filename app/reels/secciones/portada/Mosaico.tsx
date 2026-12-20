import { Box } from '@mui/material';
import { animacionDeslizar } from '@/ui/tema/movimiento';
import { TarjetaCifra } from './TarjetaCifra';
import { TarjetaReelVideo } from './TarjetaReelVideo';
import { CIFRAS_REELS } from './cifras.data';
import { PORTADA_REELS, REELS_EN_VIDEO } from './portada.data';

/** Alto de la cinta: un reel ocupa toda la altura; cada cifra, la mitad. */
const ALTO = { xs: 440, md: 540 };
const SEPARACION = 2;
/** Ancho de cada columna: los reels, un poco más anchos que las cifras. */
const ANCHO = { reel: { xs: 250, md: 310 }, cifras: { xs: 230, md: 280 } };

/**
 * Una columna: un reel a toda la altura o dos cifras una sobre otra. Las
 * cifras nunca van a doble altura: eso es solo para los reels.
 */
type Columna = { tipo: 'reel'; reel: number } | { tipo: 'cifras'; cifras: [number, number] };

/**
 * El orden de la cinta, a mano y a propósito desordenado: a veces dos reels
 * seguidos, a veces uno solo. Dos columnas de cifras nunca van pegadas,
 * tampoco al cerrar el bucle (la última columna de cifras va antes del
 * primer reel). Usa los cinco reels y las ocho cifras una vez cada uno.
 */
const COLUMNAS: Columna[] = [
    { tipo: 'reel', reel: 0 },
    { tipo: 'cifras', cifras: [0, 1] },
    { tipo: 'reel', reel: 1 },
    { tipo: 'reel', reel: 2 },
    { tipo: 'cifras', cifras: [2, 3] },
    { tipo: 'reel', reel: 3 },
    { tipo: 'cifras', cifras: [4, 5] },
    { tipo: 'reel', reel: 4 },
    { tipo: 'cifras', cifras: [6, 7] },
];

function ContenidoColumna({ columna }: { columna: Columna }) {
    if (columna.tipo === 'reel') {
        return <TarjetaReelVideo {...REELS_EN_VIDEO[columna.reel]} />;
    }
    return (
        <>
            {columna.cifras.map((i) => (
                <TarjetaCifra key={CIFRAS_REELS[i].id} {...CIFRAS_REELS[i]} />
            ))}
        </>
    );
}

function Columnas({ copia = false }: { copia?: boolean }) {
    return (
        <>
            {COLUMNAS.map((columna, indice) => (
                <Box
                    key={`${copia ? 'copia' : 'original'}-${indice}`}
                    aria-hidden={copia || undefined}
                    sx={{
                        flexShrink: 0,
                        height: '100%',
                        width: ANCHO[columna.tipo],
                        display: 'grid',
                        gridTemplateRows: columna.tipo === 'cifras' ? '1fr 1fr' : '1fr',
                        gap: SEPARACION,
                    }}
                >
                    <ContenidoColumna columna={columna} />
                </Box>
            ))}
        </>
    );
}

/**
 * Cinta bajo la portada, en fondo blanco, como la de testimonios de Podium:
 * reels en video y cifras deslizándose sin fin hacia la izquierda. En una
 * sola vista se ve todo el servicio.
 *
 * El contenido va dos veces para que el bucle no tenga salto; la copia queda
 * oculta para los lectores de pantalla. Se detiene al pasar el mouse.
 */
export function Mosaico() {
    return (
        <Box
            component="section"
            aria-label={PORTADA_REELS.etiquetaMosaico}
            sx={{
                bgcolor: 'escalania.fondoClaro',
                py: { xs: 8, md: 12 },
                overflowX: 'hidden',
                '@media (prefers-reduced-motion: reduce)': { overflowX: 'auto' },
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    gap: SEPARACION,
                    width: 'max-content',
                    height: ALTO,
                    pl: SEPARACION,
                    ...animacionDeslizar(90),
                }}
            >
                <Columnas />
                <Columnas copia />
            </Box>
        </Box>
    );
}
