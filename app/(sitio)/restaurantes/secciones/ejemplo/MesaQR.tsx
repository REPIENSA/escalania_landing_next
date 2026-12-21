import { Box, Typography } from '@mui/material';
import QrCode2RoundedIcon from '@mui/icons-material/QrCode2Rounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { MarcoCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { colores, coloresApps } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { curvaSuave, transicionAparecer, transicionEscribir } from '@/ui/tema/movimiento';
import { CARTEL_QR, LOCAL, MOMENTOS_RESENA, RESENA_PUBLICADA, type Resena } from './ejemplo.data';

const go = coloresApps.google;
const letra = tamanos.textoCaptura;
const medidas = tamanos.ejemploServicio;

interface PropsMesaQR {
    resena: Resena;
    /** Segundos desde que empezó el caso: decide qué ya se ve. */
    segundo: number;
}

/**
 * Primera escena. Lo fijo nunca se mueve: el cartelito con el QR de la mesa,
 * el nombre del local y las cinco estrellas apagadas. Lo único que cambia de
 * un caso a otro es cuántas estrellas marca el cliente y lo que escribe.
 */
export function MesaQR({ resena, segundo }: PropsMesaQR) {
    const visto = (momento: number) => segundo >= momento;

    return (
        <MarcoCaptura sx={{ height: '100%', display: 'flex', flexDirection: 'column', color: go.texto }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, bgcolor: 'escalania.fondoOscuro', color: 'escalania.textoSobreOscuro' }}>
                <Box sx={{ p: 0.5, borderRadius: tamanos.radios.icono, bgcolor: 'escalania.fondoClaro', color: 'escalania.textoSobreClaro', display: 'grid' }}>
                    <QrCode2RoundedIcon sx={{ fontSize: medidas.qr }} />
                </Box>
                <Typography variant="h5" component="p" sx={{ fontWeight: 400 }}>
                    {CARTEL_QR}
                </Typography>
            </Box>

            <Box sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box>
                    <Box sx={{ fontWeight: 600, fontSize: letra.mediano }}>{LOCAL}</Box>
                    <Box sx={{ fontSize: letra.chico, color: go.textoSecundario }}>Escribe una reseña en Google</Box>
                </Box>

                {/* Las estrellas se encienden una tras otra hasta la que marcó el cliente. */}
                <Box sx={{ display: 'flex' }}>
                    {Array.from({ length: 5 }, (_, i) => {
                        const encendida = i < resena.estrellas && visto(MOMENTOS_RESENA.estrellas + i * 0.12);
                        return (
                            <StarRoundedIcon
                                key={i}
                                sx={{ fontSize: medidas.estrellaGrande, color: encendida ? go.estrella : colores.bordeSobreClaro, transition: encendida ? `color 0.25s ${curvaSuave}` : 'none' }}
                            />
                        );
                    })}
                </Box>

                <Box sx={{ minHeight: medidas.cajaResena, p: 1.5, borderRadius: tamanos.capturaResena.radioRespuesta, border: '1px solid', borderColor: colores.bordeSobreClaro, fontSize: letra.mediano }}>
                    {resena.lineas.map(({ texto, momento }) => (
                        <Box key={texto} sx={{ width: 'fit-content', ...transicionEscribir(visto(momento)) }}>
                            {texto}
                        </Box>
                    ))}
                </Box>

                <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
                    <Box
                        sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.75,
                            px: 1.5,
                            py: 0.75,
                            borderRadius: tamanos.radios.boton,
                            bgcolor: go.verde,
                            color: colores.textoSobreOscuro,
                            fontWeight: 600,
                            fontSize: letra.chico,
                            ...transicionAparecer(visto(MOMENTOS_RESENA.publicada)),
                        }}
                    >
                        <CheckCircleRoundedIcon sx={{ fontSize: 16 }} />
                        {RESENA_PUBLICADA}
                    </Box>
                </Box>
            </Box>
        </MarcoCaptura>
    );
}
