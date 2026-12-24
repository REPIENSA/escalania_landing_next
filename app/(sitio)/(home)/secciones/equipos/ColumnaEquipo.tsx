import Link from 'next/link';
import { Box, Button, Typography } from '@mui/material';
import { colorSecundario } from '@/ui/componentes/Seccion';
import { colorAcento } from '@/ui/componentes/servicio/acento';
import { colores } from '@/ui/tema/colores';
import { EQUIPOS_ACCION, EQUIPOS_BLOQUES, type Equipo } from './equipos.data';

type PropsColumnaEquipo = Omit<Equipo, 'id'>;

/** Ícono, nombre, promesa, los tres bloques y el pie: las filas que comparten las tres columnas. */
export const FILAS_EQUIPO = 7;

/**
 * Un equipo como columna, sin caja: su ícono grande en su color, el nombre,
 * la promesa y tres bloques que explican qué hace, para quién es y qué
 * recibes. Cada bloque lleva un ícono negro y un título chico, en negrita,
 * subrayado y del color del equipo. El precio y el botón quedan abajo.
 */
export function ColumnaEquipo({ nombre, Icono, acento, promesa, precio, href, ...textos }: PropsColumnaEquipo) {
    return (
        <Box
            component="article"
            sx={{
                display: { xs: 'flex', lg: 'grid' },
                flexDirection: 'column',
                // En escritorio cada parte ocupa la misma fila en las tres columnas,
                // así los bloques quedan alineados aunque los textos midan distinto.
                gridRow: { lg: `span ${FILAS_EQUIPO}` },
                gridTemplateRows: { lg: 'subgrid' },
            }}
        >
            <Icono aria-hidden="true" sx={{ fontSize: { xs: 64, md: 80 }, color: colorAcento(acento) }} />
            {/* El nombre enlaza a su página sin verse como enlace: a Google le dice de qué trata esa página. */}
            <Typography variant="h3" sx={{ mt: 3 }}>
                <Link href={href} style={{ color: 'inherit', textDecoration: 'none' }}>
                    {nombre}
                </Link>
            </Typography>
            <Typography variant="h4" component="p" sx={{ mt: 1.5 }}>
                {promesa}
            </Typography>

            {EQUIPOS_BLOQUES.map(({ campo, titulo, Icono: IconoBloque }) => (
                <Box key={campo} sx={{ mt: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconoBloque aria-hidden="true" sx={{ fontSize: 22, color: 'escalania.textoSobreClaro' }} />
                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: 700,
                                color: colorAcento(acento),
                                textDecoration: 'underline',
                                textDecorationThickness: 2,
                                textUnderlineOffset: 4,
                            }}
                        >
                            {titulo}
                        </Typography>
                    </Box>
                    <Typography variant="body1" sx={{ mt: 0.5, color: colorSecundario('claro') }}>
                        {textos[campo]}
                    </Typography>
                </Box>
            ))}

            <Box
                sx={{
                    mt: 'auto',
                    pt: 4,
                    alignSelf: { lg: 'end' },
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: 2,
                }}
            >
                <Typography variant="h4" component="p">
                    Desde {precio}
                </Typography>
                <Button
                    href={href}
                    variant="outlined"
                    sx={{ '--relleno': acento === 'verde' ? colores.acentoVerde : colores.acentoRosa }}
                >
                    {EQUIPOS_ACCION}
                </Button>
            </Box>
        </Box>
    );
}
