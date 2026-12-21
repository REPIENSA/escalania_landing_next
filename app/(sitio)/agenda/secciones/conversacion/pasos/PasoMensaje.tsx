import { Box, ButtonBase, Typography } from '@mui/material';
import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import { colorAcento } from '@/ui/componentes/servicio/acento';
import { colorBorde } from '@/ui/componentes/Seccion';
import { curvaSuave } from '@/ui/tema/movimiento';
import { tamanos } from '@/ui/tema/tamanos';
import { MENSAJES, ORDEN_MENSAJES, TEXTOS } from '../conversacion.data';

interface PropsPasoMensaje {
    elegido: IdInteres | null;
    onElegir: (interes: IdInteres) => void;
}

/**
 * La primera pregunta: siete opciones numeradas, una debajo de otra. Toda la
 * fila se puede tocar, y el botón "Elegir" de cada una lo deja claro.
 */
export function PasoMensaje({ elegido, onElegir }: PropsPasoMensaje) {
    return (
        <Box>
            <Typography variant="h3" component="h2" sx={{ textWrap: 'balance' }}>
                {TEXTOS.mensaje.titulo}
            </Typography>
            <Typography variant="h5" component="p" sx={{ mt: 1, fontWeight: 400 }}>
                {TEXTOS.mensaje.instruccion}
            </Typography>

            <Box
                component="ol"
                sx={{
                    listStyle: 'none',
                    m: 0,
                    p: 0,
                    mt: { xs: 2.5, md: 3 },
                    overflow: 'hidden',
                    borderRadius: tamanos.radios.tarjeta,
                    bgcolor: 'escalania.fondoClaro',
                    color: 'escalania.textoSobreClaro',
                }}
            >
                {ORDEN_MENSAJES.map((id, indice) => {
                    const { texto, acento } = MENSAJES[id];
                    const enSuColor = { bgcolor: colorAcento(acento) };

                    return (
                        <Box
                            component="li"
                            key={id}
                            sx={{ '&:not(:first-of-type)': { borderTop: '1px solid', borderColor: colorBorde('claro') } }}
                        >
                            <ButtonBase
                                onClick={() => onElegir(id)}
                                aria-current={elegido === id || undefined}
                                sx={{
                                    width: '100%',
                                    minHeight: 56,
                                    px: { xs: 2, md: 3 },
                                    py: 1,
                                    gap: { xs: 1.5, md: 2.5 },
                                    textAlign: 'left',
                                    transition: `background-color 0.25s ${curvaSuave}`,
                                    ...(elegido === id && enSuColor),
                                    '@media (hover: hover)': { '&:hover': enSuColor },
                                    '&.Mui-focusVisible': enSuColor,
                                }}
                            >
                                <Typography variant="h4" component="span" sx={{ flexShrink: 0, fontWeight: 700, width: '1.2em' }}>
                                    {indice + 1}
                                </Typography>
                                <Typography variant="h6" component="span" sx={{ flexGrow: 1, fontWeight: 500 }}>
                                    {texto}
                                </Typography>
                                <Box
                                    component="span"
                                    sx={{
                                        flexShrink: 0,
                                        px: 2,
                                        py: 0.75,
                                        borderRadius: tamanos.radios.boton,
                                        bgcolor: 'escalania.fondoOscuro',
                                        color: 'escalania.textoSobreOscuro',
                                        typography: 'body2',
                                        fontWeight: 600,
                                    }}
                                >
                                    {TEXTOS.mensaje.boton}
                                </Box>
                            </ButtonBase>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
}
