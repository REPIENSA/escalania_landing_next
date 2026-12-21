import { Box, Typography } from '@mui/material';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import { CaraAgente } from '@/ui/componentes/agentes/CaraAgente';
import { colorAcento } from '@/ui/componentes/servicio/acento';
import { tamanos } from '@/ui/tema/tamanos';
import { curvaSuave, rebote } from '@/ui/tema/movimiento';
import type { AgentePresentado } from './equipos.data';

interface PropsFilaAgente extends AgentePresentado {
    /** Fondo de la sección: sobre blanco la fila es negra; sobre negro, un gris apenas más claro. */
    tono: 'claro' | 'oscuro';
}

/**
 * Un agente como fila a todo el ancho, hermana de la fila de equipos del
 * home: a la izquierda su cara, su nombre, su cargo y su talento; a la
 * derecha, tres cosas que domina. En móvil se apila.
 */
export function FilaAgente({ id, nombre, rol, acento, talento, domina, tono }: PropsFilaAgente) {
    return (
        <Box
            component="article"
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
                alignItems: 'center',
                gap: { xs: 3, md: 6 },
                p: { xs: 3, md: 5 },
                borderRadius: tamanos.radios.tarjeta,
                bgcolor: tono === 'claro' ? 'escalania.fondoOscuro' : 'escalania.superficieOscura',
                color: 'escalania.textoSobreOscuro',
                border: '1px solid transparent',
                transition: `transform 0.5s ${curvaSuave}, border-color 0.5s ${curvaSuave}`,
                '@media (hover: hover)': {
                    '&:hover': { transform: 'translateY(-6px)', borderColor: colorAcento(acento) },
                    '&:hover .cara-agente': rebote,
                },
                '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
            }}
        >
            <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 3 } }}>
                    <CaraAgente id={id} acento={acento} className="cara-agente" sx={{ width: tamanos.caraAgente, height: tamanos.caraAgente }} />
                    <Box>
                        <Typography variant="h3">{nombre}</Typography>
                        <Typography variant="body1" sx={{ lineHeight: 1.35, color: colorAcento(acento) }}>
                            {rol}
                        </Typography>
                    </Box>
                </Box>
                <Typography variant="h5" component="p" sx={{ mt: 3, fontWeight: 500, textWrap: 'balance' }}>
                    {talento}
                </Typography>
            </Box>

            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 2 }}>
                {domina.map((item) => (
                    <Box component="li" key={item} sx={{ display: 'flex', gap: 1.5 }}>
                        <RocketLaunchRoundedIcon aria-hidden="true" sx={{ flexShrink: 0, mt: '2px', fontSize: 20 }} />
                        <Typography variant="body2">{item}</Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
