import { Box } from '@mui/material';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import { CapturaResena } from '@/ui/componentes/capturas/CapturaResena';
import { colores, coloresApps } from '@/ui/tema/colores';
import { tamanos } from '@/ui/tema/tamanos';
import { transicionAparecer, transicionEscribir } from '@/ui/tema/movimiento';
import { LOCAL, RESENAS, RESPUESTA } from './ejemplo.data';

const go = coloresApps.google;
const letra = tamanos.textoCaptura;
const RESENA = RESENAS.buena;

/** Lo que salió de la reseña del cliente: subrayado en verde dentro de la respuesta. */
const resalte = { fontWeight: 600, textDecoration: 'underline', textDecorationColor: colores.acentoVerde, textDecorationThickness: 2, textUnderlineOffset: 3 } as const;

/**
 * Segunda escena del caso bueno: la reseña ya en Google y, debajo, la
 * respuesta del restaurante que se va escribiendo. Lo subrayado muestra que
 * Estrella leyó lo que contó el cliente.
 */
export function RespuestaEscrita({ segundo }: { segundo: number }) {
    const visto = (momento: number) => segundo >= momento;
    const { momentos } = RESPUESTA;

    const respuesta = (
        <>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 0.75, mb: 0.75, ...transicionAparecer(visto(momentos.cabecera)) }}>
                <Box sx={{ fontWeight: 600 }}>Respuesta del propietario</Box>
                <Box sx={{ fontSize: letra.chico, color: go.textoSecundario }}>{RESPUESTA.tiempoRespuesta}</Box>
            </Box>
            <Box sx={{ display: 'grid', gap: 0.75 }}>
                {RESPUESTA.lineas.map(({ trozos, momento }) => (
                    <Box key={momento} component="p" sx={{ m: 0, ...transicionEscribir(visto(momento)) }}>
                        {trozos.map(({ texto, resalte: esResalte }) => (
                            <Box key={texto} component="span" sx={esResalte ? resalte : undefined}>
                                {texto}
                            </Box>
                        ))}
                    </Box>
                ))}
            </Box>
        </>
    );

    const aviso = (
        <Box
            sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                px: 1.5,
                py: 0.5,
                borderRadius: tamanos.radios.boton,
                bgcolor: 'escalania.fondoOscuro',
                color: 'escalania.textoSobreOscuro',
                fontSize: letra.chico,
                fontWeight: 600,
                ...transicionAparecer(visto(momentos.aviso)),
            }}
        >
            <ScheduleRoundedIcon sx={{ fontSize: 14 }} />
            {RESPUESTA.aviso}
        </Box>
    );

    return (
        <CapturaResena
            local={LOCAL}
            autor={RESENA.autor}
            estrellas={RESENA.estrellas}
            tiempo={RESPUESTA.tiempoResena}
            texto={RESENA.lineas.map((l) => l.texto).join(' ')}
            respuesta={respuesta}
            pie={aviso}
            sx={{ height: '100%' }}
        />
    );
}
