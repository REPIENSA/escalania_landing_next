import { Box, Button, Typography } from '@mui/material';
import type { SvgIconComponent } from '@mui/icons-material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import SouthRoundedIcon from '@mui/icons-material/SouthRounded';
import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import { Seccion, colorSecundario } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { ACCION_DEMO, enlaceDemo } from '@/ui/componentes/acciones.data';
import { animacionRecorrido, rebote } from '@/ui/tema/movimiento';
import { colorAcento, colorSobreAcento, type Acento } from './acento';

/** Diámetro del círculo de cada momento. La línea pasa por su centro. */
const CIRCULO = 56;
const GROSOR = 2;

export interface MomentoDia {
    id: string;
    /** Cuándo pasa. Va en grande, en lugar de un número de paso. */
    cuando: string;
    titulo: string;
    texto: string;
    Icono: SvgIconComponent;
}

interface PropsUnDiaServicio {
    /** El equipo de la página: la demo se abre con su mensaje ya elegido. */
    interes: IdInteres;
    acento: Acento;
    /** El título se parte en tres para pintar "tu" con el acento: la oficina es del cliente. */
    titulo: { antes: string; resalte: string; despues: string };
    texto: string;
    momentos: MomentoDia[];
}

/**
 * Un día con tu oficina virtual: cinco momentos en fila (en columna en
 * móvil) unidos por una línea que pasa el último y termina en flecha, porque
 * al día siguiente vuelve a empezar; un punto del acento la recorre. El
 * acento pinta también el "tu" del título y el círculo de cada momento, que
 * lleva su ícono y, en lugar de número, cuándo pasa. Es la misma sección en
 * todas las páginas de servicio. Al final, el botón de la demo.
 */
export function UnDiaServicio({ interes, acento, titulo, texto, momentos }: PropsUnDiaServicio) {
    const color = colorAcento(acento);

    return (
        <Seccion tono="claro" id="como-funciona">
            <EncabezadoSeccion
                tono="claro"
                titulo={
                    <>
                        {titulo.antes}
                        <Box component="span" sx={{ color }}>
                            {titulo.resalte}
                        </Box>
                        {titulo.despues}
                    </>
                }
                texto={texto}
                textoDestacado
            />

            <Box
                component="ol"
                sx={{
                    position: 'relative',
                    listStyle: 'none',
                    m: 0,
                    p: 0,
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: `repeat(${momentos.length}, 1fr)` },
                    gap: { xs: 5, lg: 4 },
                }}
            >
                <Box
                    aria-hidden="true"
                    sx={{
                        position: 'absolute',
                        bgcolor: 'escalania.textoSobreClaro',
                        top: { xs: CIRCULO / 2, lg: CIRCULO / 2 - GROSOR / 2 },
                        left: { xs: CIRCULO / 2 - GROSOR / 2, lg: CIRCULO / 2 },
                        right: { xs: 'auto', lg: 12 },
                        bottom: { xs: -24, lg: 'auto' },
                        width: { xs: GROSOR, lg: 'auto' },
                        height: { xs: 'auto', lg: GROSOR },
                    }}
                >
                    <Box
                        sx={{
                            position: 'absolute',
                            width: 16,
                            height: 16,
                            borderRadius: '50%',
                            bgcolor: color,
                            top: { xs: 0, lg: '50%' },
                            left: { xs: '50%', lg: 0 },
                            transform: 'translate(-50%, -50%)',
                            ...animacionRecorrido('y', 5),
                            '@media (min-width: 1200px)': animacionRecorrido('x', 5),
                        }}
                    />
                    <Box
                        sx={{
                            position: 'absolute',
                            display: 'flex',
                            color: 'escalania.textoSobreClaro',
                            right: { lg: -12 },
                            top: { lg: -11 },
                            bottom: { xs: -10, lg: 'auto' },
                            left: { xs: -11, lg: 'auto' },
                        }}
                    >
                        <EastRoundedIcon sx={{ display: { xs: 'none', lg: 'block' } }} />
                        <SouthRoundedIcon sx={{ display: { xs: 'block', lg: 'none' } }} />
                    </Box>
                </Box>

                {momentos.map(({ id, cuando, titulo: tituloMomento, texto: textoMomento, Icono }) => (
                    <Box
                        component="li"
                        key={id}
                        sx={{
                            position: 'relative',
                            display: { xs: 'grid', lg: 'block' },
                            gridTemplateColumns: { xs: `${CIRCULO}px 1fr` },
                            columnGap: 3,
                            '@media (hover: hover)': { '&:hover .icono-momento': rebote },
                        }}
                    >
                        <Box
                            aria-hidden="true"
                            sx={{
                                width: CIRCULO,
                                height: CIRCULO,
                                borderRadius: '50%',
                                display: 'grid',
                                placeItems: 'center',
                                bgcolor: color,
                                color: colorSobreAcento(acento),
                            }}
                        >
                            <Icono className="icono-momento" sx={{ fontSize: 28 }} />
                        </Box>
                        <Box sx={{ mt: { lg: 3 }, pt: { xs: 1, lg: 0 } }}>
                            <Typography variant="h4" component="p" sx={{ fontWeight: 800 }}>
                                {cuando}
                            </Typography>
                            <Typography variant="h6" component="h3" sx={{ mt: 1 }}>
                                {tituloMomento}
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 1, color: colorSecundario('claro') }}>
                                {textoMomento}
                            </Typography>
                        </Box>
                    </Box>
                ))}
            </Box>

            <Button href={enlaceDemo(interes)} size="large" sx={{ mt: { xs: 6, md: 8 } }}>
                {ACCION_DEMO.etiqueta}
            </Button>
        </Seccion>
    );
}
