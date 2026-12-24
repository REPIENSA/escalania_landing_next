'use client';

import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import { ISO_PAIS_POR_DEFECTO } from '@/ui/componentes/formularioContacto/codigosPaisLatam.data';
import { Seccion } from '@/ui/componentes/Seccion';
import { tamanos } from '@/ui/tema/tamanos';
import { Confirmacion } from './Confirmacion';
import { enviarSolicitud, type DatosAgenda } from './enviarSolicitud';
import { Formulario } from './Formulario';
import { INVITACION } from './formulario.data';

interface PropsAgenda {
    /** Desde qué página llegó. No se muestra: solo clasifica el pedido que recibe el equipo. */
    interes: IdInteres;
}

const DATOS_VACIOS: DatosAgenda = {
    nombreApellidos: '',
    correo: '',
    codigoPais: ISO_PAIS_POR_DEFECTO,
    whatsapp: '',
    empresa: '',
};

/** "carla ruiz" pasa a "Carla". */
function primerNombre(nombreApellidos: string): string {
    const [nombre = ''] = nombreApellidos.trim().split(/\s+/);
    return nombre.charAt(0).toLocaleUpperCase('es') + nombre.slice(1);
}

/**
 * La página entera, en negro: a la izquierda la invitación y a la derecha la
 * tarjeta blanca con los cuatro campos. Al enviar, la tarjeta cambia por la
 * confirmación. En móvil la tarjeta va debajo del texto.
 */
export function Agenda({ interes }: PropsAgenda) {
    const [datos, setDatos] = useState(DATOS_VACIOS);
    const [enviado, setEnviado] = useState(false);

    const enviar = async () => {
        const error = await enviarSolicitud(datos, interes);
        if (!error) setEnviado(true);
        return error;
    };

    return (
        <Seccion tono="oscuro" sx={ESTILOS_SECCION}>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.15fr) minmax(0, 1fr)' },
                    alignItems: 'center',
                    gap: { xs: 5, md: 8, lg: 12 },
                }}
            >
                <Box>
                    <Typography variant="h1" sx={{ textWrap: 'balance' }}>
                        {INVITACION.titulo}
                    </Typography>
                    <Typography variant="h3" component="p" sx={{ mt: { xs: 3, md: 4 }, fontWeight: 400 }}>
                        {INVITACION.subtitulo}
                    </Typography>
                    <Typography variant="body1" sx={{ mt: { xs: 2, md: 3 }, maxWidth: tamanos.anchoParrafo }}>
                        {INVITACION.texto}
                    </Typography>
                </Box>

                <Box
                    sx={{
                        p: { xs: 2.5, md: 4 },
                        borderRadius: tamanos.radios.tarjeta,
                        bgcolor: 'escalania.fondoClaro',
                        color: 'escalania.textoSobreClaro',
                    }}
                >
                    {enviado ? (
                        <Confirmacion nombre={primerNombre(datos.nombreApellidos)} />
                    ) : (
                        <Formulario datos={datos} onChange={(cambios) => setDatos({ ...datos, ...cambios })} onEnviar={enviar} />
                    )}
                </Box>
            </Box>
        </Seccion>
    );
}

/** Llena la pantalla: es la única sección de la página. */
const ESTILOS_SECCION = {
    display: 'grid',
    alignItems: 'center',
    pt: { xs: 6, md: 8 },
    pb: { xs: 8, md: 10 },
    minHeight: {
        xs: `calc(100svh - ${tamanos.altoHeader.xs}px)`,
        md: `calc(100svh - ${tamanos.altoHeader.md}px)`,
    },
};
