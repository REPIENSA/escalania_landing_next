import { Box } from '@mui/material';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { CapturaCorreo } from '@/ui/componentes/capturas/CapturaCorreo';
import { colores, coloresApps } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { animacionTramo } from '@/ui/tema/movimiento';
import { CORREO, LINEAS_CORREO, LISTO_PARA_ENVIAR } from './busqueda.data';

/**
 * El correo para la cafetería, que se va escribiendo línea por línea justo
 * después de que Lupita termina de estudiarla. Lo que salió de la
 * investigación va subrayado en rosa, para que se vea de dónde salió cada
 * dato. Al pie, el aviso de que está listo para salir.
 */
export function CorreoEscrito() {
    const aviso = (
        <Box
            sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                px: 1.5,
                py: 0.5,
                borderRadius: tamanos.radios.boton,
                bgcolor: coloresApps.gmail.azul,
                color: colores.textoSobreOscuro,
                fontSize: tamanos.textoCaptura.chico,
                fontWeight: 600,
                ...animacionTramo(70),
            }}
        >
            <SendRoundedIcon sx={{ fontSize: 14 }} />
            {LISTO_PARA_ENVIAR}
        </Box>
    );

    return (
        <CapturaCorreo {...CORREO} retrasoS={1.2} pie={aviso} sx={{ height: '100%' }}>
            <Box sx={{ display: 'grid', gap: 1.25 }}>
                {LINEAS_CORREO.map(({ trozos, tramo }) => (
                    <Box key={tramo} component="p" sx={{ m: 0, ...animacionTramo(tramo, 'escribir') }}>
                        {trozos.map(({ texto, resalte }) => (
                            <Box
                                key={texto}
                                component="span"
                                sx={
                                    resalte
                                        ? { fontWeight: 600, textDecoration: 'underline', textDecorationColor: colores.acentoRosa, textDecorationThickness: 2, textUnderlineOffset: 3 }
                                        : undefined
                                }
                            >
                                {texto}
                            </Box>
                        ))}
                    </Box>
                ))}
            </Box>
        </CapturaCorreo>
    );
}
