import { Box, Typography } from '@mui/material';
import { colores } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { animacionKaraoke } from '@/ui/tema/movimiento';
import { LogoTuMarca } from '@/ui/componentes/capturas/LogoTuMarca';
import type { ReelEnVideo } from './portada.data';

/**
 * Un reel del mosaico, a toda la altura: el video corre de fondo, en silencio
 * y en bucle, y encima el gancho se va pintando palabra por palabra, como los
 * subtítulos de un reel. Arriba, una pastilla con su categoría; abajo, la
 * cuenta del negocio.
 *
 * Quien pide menos movimiento ve el primer cuadro fijo y el texto quieto.
 */
export function TarjetaReelVideo({ cuenta, categoria, gancho, video }: Omit<ReelEnVideo, 'id'>) {
    const palabras = gancho.split(' ');

    return (
        <Box
            sx={{
                position: 'relative',
                height: '100%',
                borderRadius: tamanos.radios.tarjeta,
                overflow: 'hidden',
                bgcolor: 'escalania.fondoOscuro',
                backgroundImage: `url(${video.poster})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: 'escalania.textoSobreOscuro',
                '@media (prefers-reduced-motion: reduce)': { '& video': { display: 'none' } },
            }}
        >
            <Box
                component="video"
                src={video.src}
                poster={video.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />

            {/* Sombra de abajo hacia arriba, para que el texto se lea sobre cualquier toma. */}
            <Box
                aria-hidden="true"
                sx={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(to top, ${colores.fondoOscuro} 0%, transparent 60%)`,
                }}
            />

            <Box sx={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', p: 2.5 }}>
                {/* Pastilla con la categoría del negocio. */}
                <Typography
                    variant="body2"
                    component="span"
                    sx={{
                        alignSelf: 'flex-start',
                        px: 1.5,
                        py: 0.5,
                        borderRadius: tamanos.radios.boton,
                        bgcolor: 'escalania.fondoClaro',
                        color: 'escalania.textoSobreClaro',
                        fontWeight: 600,
                    }}
                >
                    {categoria}
                </Typography>

                <Box>
                    <Box
                        component="p"
                        sx={{ m: 0, fontWeight: 900, fontSize: tamanos.textoCaptura.gancho, '--resalte': colores.acentoVerde }}
                    >
                        {palabras.map((palabra, indice) => (
                            <Box key={`${palabra}-${indice}`} component="span" sx={animacionKaraoke(indice, palabras.length)}>
                                {palabra}{' '}
                            </Box>
                        ))}
                    </Box>
                    <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1, fontSize: tamanos.textoCaptura.base, fontWeight: 600 }}>
                        <LogoTuMarca tamano={26} />
                        {cuenta}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
