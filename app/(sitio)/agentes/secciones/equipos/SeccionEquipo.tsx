import { Box, Link, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { IconoEquipo } from '@/ui/componentes/equipos/IconoEquipo';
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
export function SeccionEquipo({ nombre, Icono, acento, texto, href, agentes, tono }: PropsSeccionEquipo) {
    return (
        <Seccion tono={tono}>
            <Box sx={{ mb: tamanos.espacioTitulo }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconoEquipo Icono={Icono} acento={acento} />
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
                    fontSize: tamanos.enlaceTexto.letra,
                    textUnderlineOffset: tamanos.enlaceTexto.separacionSubrayado,
                    textDecorationColor: 'currentColor',
                    '@media (hover: hover)': { '&:hover': { textDecorationThickness: '2px' } },
                }}
            >
                Quiero saber más de {nombre}
            </Link>
        </Seccion>
    );
}
