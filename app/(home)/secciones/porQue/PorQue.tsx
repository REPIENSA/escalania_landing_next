import { Box } from '@mui/material';
import { Seccion } from '@/ui/componentes/Seccion';
import { EncabezadoSeccion } from '@/ui/componentes/EncabezadoSeccion';
import { FilaRazon } from './FilaRazon';
import { POR_QUE, RAZONES } from './porQue.data';

/** ¿Por qué Escalania?: tres razones, cada una con su imagen, alternando lados. */
export function PorQue() {
    return (
        <Seccion tono="oscuro">
            <EncabezadoSeccion tono="oscuro" titulo={POR_QUE.titulo} texto={POR_QUE.texto} />
            <Box sx={{ display: 'grid', gap: { xs: 8, md: 12 } }}>
                {RAZONES.map(({ id, ...razon }, indice) => (
                    <FilaRazon key={id} {...razon} imagenDerecha={indice % 2 === 1} />
                ))}
            </Box>
        </Seccion>
    );
}
