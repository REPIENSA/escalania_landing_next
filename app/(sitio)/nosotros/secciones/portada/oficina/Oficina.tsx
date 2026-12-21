'use client';

import { useRef } from 'react';
import { Box } from '@mui/material';
import { VISTA } from './geometria';
import { AGENTES, ALTO_PLANTA_METROS, CASILLA_PLANTA, profundidad } from './distribucion';
import { Habitacion } from './Habitacion';
import { ParedDerecha } from './ParedDerecha';
import { AireAcondicionado } from './AireAcondicionado';
import { Escritorio } from './Escritorio';
import { Planta } from './Planta';
import { Perrito } from './Perrito';
import { usePaseoPerrito } from './usePaseoPerrito';

/**
 * Una oficina virtual en 3D isométrico, de noche: fondo negro, trazo blanco y
 * volumen en grises. Cuatro agentes teclean en sus cubículos, un perrito pasea
 * a su aire por los pasillos y en la pared izquierda sopla un aire
 * acondicionado. Ocupa todo el ancho que le den.
 */
export function Oficina() {
    const svg = useRef<SVGSVGElement>(null);
    const perrito = usePaseoPerrito(svg);
    const planta = <Planta casilla={CASILLA_PLANTA} altoMetros={ALTO_PLANTA_METROS} />;
    const escritorios = AGENTES.map((agente) => <Escritorio key={agente.casilla.join()} {...agente} />);

    return (
        <Box component="svg" ref={svg} viewBox={VISTA} sx={{ display: 'block', width: '100%', height: 'auto' }}>
            <Habitacion />
            <ParedDerecha />
            <AireAcondicionado />
            {planta}
            {escritorios}
            <Perrito {...perrito} />
            {/*
             * Lo que está delante del perrito lo tapa. Encima de él va una
             * copia de cada cubículo y de la planta, que solo se ve cuando
             * está más adelante que el perrito. Así puede pasar por detrás o
             * por delante de todo sin mover nada de lugar.
             */}
            {AGENTES.map((agente, n) => (
                <g key={agente.casilla.join()} style={{ opacity: profundidad(agente.casilla) > perrito.profundidad ? 1 : 0 }}>
                    {escritorios[n]}
                </g>
            ))}
            <g style={{ opacity: profundidad(CASILLA_PLANTA) > perrito.profundidad ? 1 : 0 }}>{planta}</g>
        </Box>
    );
}
