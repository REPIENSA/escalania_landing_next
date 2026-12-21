'use client';

import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { Conector } from '@/ui/componentes/capturas/Conector';
import { MarcoCaptura } from '@/ui/componentes/capturas/MarcoCaptura';
import { LeyendaEscena } from '@/ui/componentes/servicio/EjemploServicio';
import { transicionAparecer } from '@/ui/tema/movimiento';
import { MesaQR } from './MesaQR';
import { RespuestaEscrita } from './RespuestaEscrita';
import { ChatGerente } from './ChatGerente';
import { DURACION_CASO_S, ESCENA_DERECHA, ESCENA_RESENA, MOMENTO_DERECHA, ORDEN_CASOS, RESENAS, type IdCaso } from './ejemplo.data';

/** Cada cuánto avanza el reloj de la escena, en segundos. */
const TIC_S = 0.1;

/** Qué caso toca y cuántos segundos lleva, a partir del tiempo total transcurrido. */
function momentoDelCiclo(transcurrido: number): { caso: IdCaso; segundo: number } {
    const vuelta = ORDEN_CASOS.reduce((total, id) => total + DURACION_CASO_S[id], 0);
    let resto = transcurrido % vuelta;
    for (const caso of ORDEN_CASOS) {
        if (resto < DURACION_CASO_S[caso]) return { caso, segundo: resto };
        resto -= DURACION_CASO_S[caso];
    }
    return { caso: ORDEN_CASOS[0], segundo: 0 };
}

/**
 * Las dos escenas del ejemplo, que se turnan: la reseña buena, que Estrella
 * responde, y la de 2 estrellas, por la que le escribe al gerente. Un reloj
 * cuenta los segundos de cada caso y cada pieza se deja ver en su momento;
 * al terminar, todo queda quieto 3 segundos y empieza el otro caso. La
 * mesa nunca se vacía: solo cambian las estrellas marcadas y el texto.
 */
export function EscenasAlternadas() {
    const [tic, setTic] = useState(0);

    useEffect(() => {
        const reloj = setInterval(() => setTic((t) => t + 1), TIC_S * 1000);
        return () => clearInterval(reloj);
    }, []);

    const { caso, segundo } = momentoDelCiclo(tic * TIC_S);
    const derechaLlena = segundo >= MOMENTO_DERECHA;

    return (
        <>
            <Box sx={{ gridArea: 't1' }}>
                <LeyendaEscena {...ESCENA_RESENA} />
            </Box>
            <Box sx={{ gridArea: 'm1' }}>
                <MesaQR resena={RESENAS[caso]} segundo={segundo} />
            </Box>
            <Box sx={{ gridArea: 'c', alignSelf: 'center', py: { xs: 1, lg: 0 } }}>
                <Conector />
            </Box>
            {/*
              Los dos casos van uno encima del otro en la misma celda y solo
              se ve el del turno: así la sección mide siempre lo mismo y la
              página no salta al cambiar de caso.
            */}
            <Box sx={{ gridArea: 't2', display: 'grid' }}>
                {ORDEN_CASOS.map((id) => (
                    <Box key={id} aria-hidden={id !== caso} sx={{ gridArea: '1 / 1', visibility: id === caso ? 'visible' : 'hidden' }}>
                        <LeyendaEscena {...ESCENA_DERECHA[id]} />
                    </Box>
                ))}
            </Box>
            {/*
              La tarjeta de la derecha empieza en blanco, porque todavía no se
              sabe qué pasará. Si la reseña es buena, se llena con la
              respuesta en Google; si es mala, recién aparece el WhatsApp.
            */}
            <Box sx={{ gridArea: 'm2', display: 'grid' }}>
                <MarcoCaptura sx={{ gridArea: '1 / 1', height: '100%' }} />
                <Box sx={{ gridArea: '1 / 1', visibility: caso === 'buena' ? 'visible' : 'hidden', ...transicionAparecer(caso === 'buena' && derechaLlena) }}>
                    <RespuestaEscrita segundo={caso === 'buena' ? segundo : 0} />
                </Box>
                <Box sx={{ gridArea: '1 / 1', visibility: caso === 'mala' ? 'visible' : 'hidden', ...transicionAparecer(caso === 'mala' && derechaLlena) }}>
                    <ChatGerente segundo={caso === 'mala' ? segundo : 0} />
                </Box>
            </Box>
        </>
    );
}
