import { Box, Typography } from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { Seccion, colorBorde } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { Foto } from '@/ui/componentes/Foto';
import { tamanos } from '@/ui/tema/tamanos';
import { DECISIONES, REGLAS, RUBROS } from './reglas.data';

/**
 * Tu marca, tus reglas: lo que decide el cliente (el tono y los temas
 * primero), cada punto con un check blanco en círculo rosa, y debajo los
 * rubros donde mejor funciona, en pastillas blancas que resaltan sobre el negro. A la derecha, una foto; en
 * móvil va debajo.
 */
export function Reglas() {
    return (
        <Seccion tono="oscuro" id="reglas">
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                    alignItems: 'center',
                    gap: { xs: 6, md: 10 },
                }}
            >
                <Box>
                    <EncabezadoSeccion tono="oscuro" titulo={REGLAS.titulo} texto={REGLAS.texto} textoDestacado />

                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                        {DECISIONES.map((decision) => (
                            <Box
                                component="li"
                                key={decision}
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: '28px 1fr',
                                    gap: 2,
                                    alignItems: 'start',
                                    py: 2,
                                    borderTop: '1px solid',
                                    borderColor: colorBorde('oscuro'),
                                }}
                            >
                                <Box
                                    aria-hidden="true"
                                    sx={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: '50%',
                                        display: 'grid',
                                        placeItems: 'center',
                                        bgcolor: 'escalania.acentoRosa',
                                        color: 'escalania.textoSobreOscuro',
                                    }}
                                >
                                    <CheckRoundedIcon sx={{ fontSize: 18 }} />
                                </Box>
                                <Typography variant="body1">{decision}</Typography>
                            </Box>
                        ))}
                    </Box>

                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, mt: { xs: 4, md: 5 }, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {RUBROS.map((rubro) => (
                            <Typography
                                key={rubro}
                                component="li"
                                variant="body1"
                                sx={{
                                    px: 2.25,
                                    py: 1,
                                    borderRadius: tamanos.radios.boton,
                                    bgcolor: 'escalania.fondoClaro',
                                    color: 'escalania.textoSobreClaro',
                                    fontWeight: 600,
                                }}
                            >
                                {rubro}
                            </Typography>
                        ))}
                    </Box>
                </Box>

                <Foto tono="oscuro" {...REGLAS.foto} />
            </Box>
        </Seccion>
    );
}
