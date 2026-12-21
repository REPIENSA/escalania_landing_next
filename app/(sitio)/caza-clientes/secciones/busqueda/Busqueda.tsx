import { Box, Typography } from '@mui/material';
import PhotoCameraRoundedIcon from '@mui/icons-material/PhotoCameraRounded';
import { Conector } from '@/ui/componentes/capturas/Conector';
import { colorSecundario } from '@/ui/componentes/Seccion';
import { colorAcento, colorSobreAcento } from '@/ui/componentes/servicio/acento';
import { tamanos } from '@/ui/tema/tamanos';
import { MapaBusqueda } from './MapaBusqueda';
import { CorreoEscrito } from './CorreoEscrito';
import { BUSQUEDA, EJEMPLO, ESCENAS } from './busqueda.data';

/** El título corto y la línea que explican cada escena, encima de su captura. */
function Leyenda({ titulo, texto, area }: { titulo: string; texto: string; area: string }) {
    return (
        <Box sx={{ gridArea: area, mb: { xs: 3, md: 4 } }}>
            <Typography variant="h4" component="h2">
                {titulo}
            </Typography>
            <Typography variant="body1" sx={{ mt: 1, color: colorSecundario('claro') }}>
                {texto}
            </Typography>
        </Box>
    );
}

/** El recuadro negro sobre las escenas: pone al visitante en el lugar del que vende. */
function Ejemplo() {
    return (
        <Box
            sx={{
                gridArea: 'e',
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 2, md: 3 },
                p: { xs: 2.5, md: 3.5 },
                mb: { xs: 6, md: 8 },
                mt: { xs: 2, md: 3 },
                borderRadius: tamanos.radios.tarjeta,
                bgcolor: 'escalania.fondoOscuro',
                color: 'escalania.textoSobreOscuro',
            }}
        >
            <Box
                sx={{
                    width: { xs: 48, md: 64 },
                    height: { xs: 48, md: 64 },
                    flexShrink: 0,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: colorAcento('rosa'),
                    color: colorSobreAcento('rosa'),
                }}
            >
                <PhotoCameraRoundedIcon sx={{ fontSize: { xs: 26, md: 34 } }} />
            </Box>
            <Box>
                {/* Todo el recuadro en h5 y sin negrita, a pedido de Paul. */}
                <Typography variant="h5" component="p" sx={{ fontWeight: 400 }}>
                    {EJEMPLO.titulo} {EJEMPLO.texto}
                </Typography>
            </Box>
        </Box>
    );
}

/**
 * Bajo la portada, en blanco, ocupa el lugar de la cinta de Fábrica de
 * Reels: lo que hace Caza Clientes en dos escenas que se entienden sin leer
 * nada más. En el mapa, la lupa encuentra una cafetería y Lupita estudia sus
 * redes, sus reseñas y su web; una flecha lleva al correo que Emiliano
 * escribe con esos datos. Las dos escenas corren en un mismo ciclo.
 */
export function Busqueda() {
    return (
        <Box
            component="section"
            aria-label={BUSQUEDA.etiqueta}
            sx={{ bgcolor: 'escalania.fondoClaro', color: 'escalania.textoSobreClaro', py: { xs: 8, md: 12 }, px: tamanos.margenLateral }}
        >
            {/* En móvil, una escena debajo de la otra; en escritorio, lado a lado con la flecha entre las capturas. */}
            <Box
                sx={{
                    // Un 15 % más angosto que el resto de la página, a pedido de Paul: las capturas no deben dominar.
                    maxWidth: tamanos.anchoMaximo * 0.85,
                    mx: 'auto',
                    display: 'grid',
                    gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) 96px minmax(0, 1fr)' },
                    gridTemplateAreas: { xs: '"h" "e" "t1" "m1" "c" "t2" "m2"', lg: '"h h h" "e e e" "t1 . t2" "m1 c m2"' },
                }}
            >
                <Typography variant="h3" component="p" sx={{ gridArea: 'h' }}>
                    {EJEMPLO.encabezado}
                </Typography>
                <Ejemplo />
                <Leyenda {...ESCENAS.mapa} area="t1" />
                {/* Las dos capturas se estiran al alto de la fila: miden lo mismo. */}
                <Box sx={{ gridArea: 'm1' }}>
                    <MapaBusqueda />
                </Box>
                <Box sx={{ gridArea: 'c', alignSelf: 'center', py: { xs: 1, lg: 0 } }}>
                    <Conector />
                </Box>
                <Leyenda {...ESCENAS.correo} area="t2" />
                <Box sx={{ gridArea: 'm2' }}>
                    <CorreoEscrito />
                </Box>
            </Box>
        </Box>
    );
}
