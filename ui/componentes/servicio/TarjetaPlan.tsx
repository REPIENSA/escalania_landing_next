import { Fragment } from 'react';
import { Box, Typography } from '@mui/material';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import { colorBorde, colorSecundario } from '@/ui/componentes/Seccion';
import { tamanos } from '@/ui/tema/tamanos';
import { curvaSuave } from '@/ui/tema/movimiento';
import { colorAcento, type Acento } from './acento';

/** Todas las medidas de la tarjeta viven en el tema. */
const medidas = tamanos.tarjetaPlan;

interface PropsTarjetaPlan {
    /** Lo que de verdad cambia entre planes, en gigante: los reels al día, las casillas. */
    cifra: string;
    /** Lo que cuenta la cifra. Va chico, al costado. */
    etiquetaCifra: string;
    incluye: string[];
    precio: string;
    /** Lo que va bajo el precio. */
    periodo: string;
    acento: Acento;
    /** Tono de la sección donde va: sobre negro, la tarjeta se aclara un poco para despegarse. */
    sobre: 'claro' | 'oscuro';
}

const esNumero = (parte?: string) => /\d/.test(parte ?? '');

/**
 * "3 a 5 locales" en una sola línea, todo sobre la misma base: los números
 * en grande, la palabra que une dos números en mediano y el resto, chico.
 */
function CifraEnLinea({ texto }: { texto: string }) {
    const partes = texto.split(' ');

    return (
        <Typography variant="h5" component="h3" sx={{ whiteSpace: 'nowrap' }}>
            {partes.map((parte, indice) => {
                const uneNumeros = esNumero(partes[indice - 1]) && esNumero(partes[indice + 1]);
                return (
                    <Fragment key={`${parte}-${indice}`}>
                        {indice > 0 && ' '}
                        {esNumero(parte) && (
                            <Typography variant="h2" component="span" sx={{ fontWeight: 900 }}>
                                {parte}
                            </Typography>
                        )}
                        {uneNumeros && (
                            <Typography variant="h3" component="span" sx={{ mx: 0.25 }}>
                                {parte}
                            </Typography>
                        )}
                        {!esNumero(parte) && !uneNumeros && parte}
                    </Fragment>
                );
            })}
        </Typography>
    );
}

/**
 * Un plan como tarjeta negra: lo que cambia entre planes en gigante, todo
 * lo que incluye con un cohete rosa por viñeta, y el precio. Todas miden lo
 * mismo y ninguna se destaca; el borde del acento se enciende al pasar el
 * mouse.
 */
export function TarjetaPlan({ cifra, etiquetaCifra, incluye, precio, periodo, acento, sobre }: PropsTarjetaPlan) {
    return (
        <Box
            component="article"
            sx={{
                height: '100%',
                // Para que todas midan lo mismo aunque la cifra sea larga.
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                px: medidas.paddingLateral,
                py: medidas.paddingVertical,
                borderRadius: tamanos.radios.tarjeta,
                bgcolor: sobre === 'oscuro' ? 'escalania.superficieOscura' : 'escalania.fondoOscuro',
                color: 'escalania.textoSobreOscuro',
                border: medidas.borde,
                borderColor: 'transparent',
                transition: `transform 0.5s ${curvaSuave}, border-color 0.5s ${curvaSuave}`,
                '@media (hover: hover)': {
                    '&:hover': { transform: 'translateY(-6px)', borderColor: colorAcento(acento) },
                },
                '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
            }}
        >
            <CifraEnLinea texto={`${cifra} ${etiquetaCifra}`} />

            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: medidas.espacioBloques, mb: medidas.espacioPrecio, display: 'grid', gap: medidas.espacioItems }}>
                {incluye.map((item) => (
                    <Box component="li" key={item} sx={{ display: 'flex', alignItems: 'center', gap: medidas.espacioItems }}>
                        <RocketLaunchRoundedIcon aria-hidden="true" sx={{ fontSize: medidas.icono, color: 'escalania.acentoRosa' }} />
                        <Typography variant="body2">{item}</Typography>
                    </Box>
                ))}
            </Box>

            <Box sx={{ mt: 'auto', pt: medidas.espacioBloques, borderTop: '1px solid', borderColor: colorBorde('oscuro') }}>
                <Typography variant="h3" component="p">
                    {precio}
                </Typography>
                <Typography variant="body2" sx={{ color: colorSecundario('oscuro') }}>
                    {periodo}
                </Typography>
            </Box>
        </Box>
    );
}
