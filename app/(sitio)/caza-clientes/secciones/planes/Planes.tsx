import { Box, Typography } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { tamanos } from '@/ui/tema/tamanos';
import { TarjetaPlan } from '@/ui/componentes/servicio/TarjetaPlan';
import { LISTA_PLANES, PLANES, RUBROS } from './planes.data';

/**
 * Precios a la vista, defendidos por lo que vale un cliente nuevo y no por la
 * cantidad de correos. Arriba el título a todo el ancho; debajo, tres
 * columnas: la pregunta y para quién es, en pastillas blancas sobre negro, y
 * los dos planes. Sin botón: la demo está justo debajo, en el cierre.
 */
export function Planes() {
    return (
        <Seccion tono="oscuro" id="planes">
            <EncabezadoSeccion tono="oscuro" titulo={PLANES.titulo} anchoCompleto />

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: { xs: 2, md: 3 }, alignItems: 'start' }}>
                <Box sx={{ gridColumn: { md: '1 / -1', lg: 'auto' }, mb: { xs: 2, lg: 0 } }}>
                    <Typography variant="h4" component="p" sx={{ fontWeight: 400 }}>
                        {PLANES.texto}
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 3, fontWeight: 600 }}>
                        {PLANES.paraQuien}
                    </Typography>
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mt: 2, display: 'flex', flexWrap: 'wrap', columnGap: 1, rowGap: 2 }}>
                        {RUBROS.map((rubro) => (
                            <Typography
                                key={rubro}
                                component="li"
                                variant="body2"
                                sx={{ px: 2, py: 0.75, borderRadius: tamanos.radios.boton, bgcolor: 'escalania.fondoClaro', color: 'escalania.textoSobreClaro', fontWeight: 500 }}
                            >
                                {rubro}
                            </Typography>
                        ))}
                    </Box>
                </Box>

                {LISTA_PLANES.map(({ id, casillas, etiquetaCasillas, ...plan }) => (
                    <TarjetaPlan key={id} {...plan} cifra={casillas} etiquetaCifra={etiquetaCasillas} acento="rosa" sobre="oscuro" />
                ))}
            </Box>
        </Seccion>
    );
}
