import { Box, Link, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { colorAcento, colorSobreAcento } from '@/ui/componentes/servicio/acento';
import { tamanos } from '@/ui/tema/tamanos';
import { FilaAgente } from './FilaAgente';
import type { EquipoDeAgentes } from './equipos.data';

interface PropsSeccionEquipo extends EquipoDeAgentes {
    tono: 'claro' | 'oscuro';
}

/**
 * Un equipo con sus agentes, uno por fila. El cambio de fondo entre
 * secciones deja ver dónde termina un equipo y empieza el otro. Cierra con
 * un enlace discreto a la página del equipo.
 */
export function SeccionEquipo({ id, nombre, Icono, acento, texto, href, agentes, tono }: PropsSeccionEquipo) {
    return (
        <Seccion tono={tono} id={id}>
            <Box sx={{ mb: tamanos.espacioTitulo }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                        aria-hidden="true"
                        sx={{
                            flexShrink: 0,
                            width: 52,
                            height: 52,
                            borderRadius: tamanos.radios.icono,
                            display: 'grid',
                            placeItems: 'center',
                            bgcolor: colorAcento(acento),
                            color: colorSobreAcento(acento),
                        }}
                    >
                        <Icono sx={{ fontSize: 30 }} />
                    </Box>
                    <Typography variant="h2">{nombre}</Typography>
                </Box>
                <Typography variant="h4" component="p" sx={{ mt: 2, fontWeight: 400 }}>
                    {texto}
                </Typography>
            </Box>

            <Box sx={{ display: 'grid', gap: { xs: 2, md: 3 } }}>
                {agentes.map((agente) => (
                    <FilaAgente key={agente.id} {...agente} tono={tono} />
                ))}
            </Box>

            <Link
                href={href}
                color="inherit"
                underline="always"
                sx={{
                    display: 'inline-block',
                    mt: { xs: 4, md: 5 },
                    py: 1,
                    fontWeight: 600,
                    fontSize: '1.08rem',
                    textUnderlineOffset: '6px',
                    textDecorationColor: 'currentColor',
                    '@media (hover: hover)': { '&:hover': { textDecorationThickness: '2px' } },
                }}
            >
                Quiero saber más de {nombre}
            </Link>
        </Seccion>
    );
}
