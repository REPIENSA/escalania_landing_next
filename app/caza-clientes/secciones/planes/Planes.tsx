import { Box, Typography } from '@mui/material';
import { Seccion, colorSecundario } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { tamanos } from '@/ui/tema/tamanos';
import { TarjetaPlan } from '@/ui/componentes/servicio/TarjetaPlan';
import { LISTA_PLANES, PLANES, RUBROS } from './planes.data';

/**
 * Precios a la vista, defendidos por lo que vale un cliente nuevo y no por la
 * cantidad de correos. A la izquierda la pregunta y para quién es, en
 * pastillas blancas sobre negro; a la derecha, los planes. Sin botón: la demo está justo
 * debajo, en el cierre.
 */
export function Planes() {
    return (
        <Seccion tono="oscuro" id="planes">
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '4fr 7fr' }, gap: { xs: 2, lg: 8 }, alignItems: 'start' }}>
                <Box>
                    <EncabezadoSeccion tono="oscuro" titulo={PLANES.titulo} texto={PLANES.texto} textoDestacado />
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {PLANES.paraQuien}
                    </Typography>
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mt: 2, mb: { xs: 4, lg: 0 }, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {RUBROS.map((rubro) => (
                            <Typography
                                key={rubro}
                                component="li"
                                variant="body2"
                                sx={{ px: 2, py: 0.75, borderRadius: tamanos.radios.boton, bgcolor: 'escalania.fondoClaro', color: 'escalania.textoSobreClaro', fontWeight: 600 }}
                            >
                                {rubro}
                            </Typography>
                        ))}
                    </Box>
                </Box>

                <Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: { xs: 2, md: 3 } }}>
                        {LISTA_PLANES.map(({ id, casillas, etiquetaCasillas, ...plan }) => (
                            <TarjetaPlan key={id} {...plan} cifra={casillas} etiquetaCifra={etiquetaCasillas} acento="rosa" sobre="oscuro" />
                        ))}
                    </Box>
                    <Typography variant="body2" sx={{ mt: 2.5, color: colorSecundario('oscuro') }}>
                        {PLANES.letraChica}
                    </Typography>
                </Box>
            </Box>
        </Seccion>
    );
}
