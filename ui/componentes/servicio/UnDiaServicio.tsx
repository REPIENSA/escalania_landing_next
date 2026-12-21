import { Box, Button, Typography } from '@mui/material';
import { FlechaViva } from '@/ui/componentes/FlechaViva';
import { coloresEstacion } from '@/ui/componentes/coloresFlecha';
import type { SvgIconComponent } from '@mui/icons-material';
import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import { Seccion, colorSecundario } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { ACCION_DEMO, enlaceDemo } from '@/ui/componentes/acciones.data';
import { rebote } from '@/ui/tema/movimiento';
import { colorAcento, type Acento } from './acento';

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
    /** El título se parte en tres para pintar "tu" con el acento: el equipo es del cliente. */
    titulo: { antes: string; resalte: string; despues: string };
    texto: string;
    momentos: MomentoDia[];
}

/**
 * Un día con tu equipo de IA: cinco momentos en fila (en columna en
 * móvil) unidos por una línea que pasa el último y termina en flecha, porque
 * al día siguiente vuelve a empezar; un bocado negro la recorre. El acento
 * pinta el "tu" del título; el círculo de cada momento es negro y lleva su
 * ícono y, en lugar de número, cuándo pasa. Es la misma sección en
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
                <FlechaViva
                    horizontalDesde="lg"
                    fondo="claro"
                    duracionS={5}
                    estaciones=".circulo-momento"
                    sx={{
                        position: 'absolute',
                        top: { xs: CIRCULO / 2, lg: CIRCULO / 2 - GROSOR / 2 },
                        left: { xs: CIRCULO / 2 - GROSOR / 2, lg: CIRCULO / 2 },
                        right: { xs: 'auto', lg: 12 },
                        bottom: { xs: -24, lg: 'auto' },
                        width: { xs: GROSOR, lg: 'auto' },
                        height: { xs: 'auto', lg: GROSOR },
                    }}
                />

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
                            className="circulo-momento"
                            sx={{
                                width: CIRCULO,
                                height: CIRCULO,
                                borderRadius: '50%',
                                display: 'grid',
                                placeItems: 'center',
                                ...coloresEstacion('claro'),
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
