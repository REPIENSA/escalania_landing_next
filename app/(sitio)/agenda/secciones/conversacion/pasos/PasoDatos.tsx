'use client';

import { useState, type FormEvent } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { CampoTelefonoFormulario } from '@/ui/componentes/formularioContacto/CampoTelefonoFormulario';
import { CampoTextoFormulario } from '@/ui/componentes/formularioContacto/CampoTextoFormulario';
import { obtenerPaisPorIso } from '@/ui/componentes/formularioContacto/codigosPaisLatam.data';
import {
    validarCorreo,
    validarNombreApellidos,
    validarWhatsapp,
} from '@/ui/componentes/formularioContacto/validacionesContacto';
import { TEXTOS } from '../conversacion.data';
import { estilosCampoConversacion } from '../estilosCampoConversacion';
import type { DatosPersona } from '../useConversacion';

interface PropsPasoDatos {
    datos: DatosPersona;
    onChange: (cambios: Partial<DatosPersona>) => void;
    /** Envía todo. Devuelve el mensaje de error, o un texto vacío si llegó bien. */
    onEnviar: () => Promise<string>;
}

const validar = (datos: DatosPersona) => ({
    nombreApellidos: validarNombreApellidos(datos.nombreApellidos),
    correo: validarCorreo(datos.correo),
    whatsapp: validarWhatsapp(datos.whatsapp, obtenerPaisPorIso(datos.codigoPais)),
});

/** Lo básico, al final: nombre y, debajo, WhatsApp con el código de su país y correo, lado a lado en computadora. */
export function PasoDatos({ datos, onChange, onEnviar }: PropsPasoDatos) {
    // Los errores aparecen al primer intento de envío y desde ahí se corrigen mientras escribe.
    const [intentoEnviar, setIntentoEnviar] = useState(false);
    const [enviando, setEnviando] = useState(false);
    const [errorEnvio, setErrorEnvio] = useState('');

    const errores = validar(datos);
    const error = (campo: keyof typeof errores) => ({
        error: intentoEnviar && Boolean(errores[campo]),
        helperText: intentoEnviar ? errores[campo] : '',
    });

    const manejarEnvio = async (evento: FormEvent) => {
        evento.preventDefault();
        setIntentoEnviar(true);
        if (enviando || Object.values(errores).some(Boolean)) return;

        setEnviando(true);
        setErrorEnvio('');
        setErrorEnvio(await onEnviar());
        setEnviando(false);
    };

    return (
        <Box component="form" onSubmit={manejarEnvio} noValidate sx={{ display: 'grid', gap: 2 }}>
            <CampoTextoFormulario
                label="Nombre y apellidos"
                autoComplete="name"
                value={datos.nombreApellidos}
                onChange={(nombreApellidos) => onChange({ nombreApellidos })}
                estilos={estilosCampoConversacion}
                {...error('nombreApellidos')}
            />
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' } }}>
                <CampoTelefonoFormulario
                    label="WhatsApp"
                    codigoPais={datos.codigoPais}
                    onCodigoPaisChange={(codigoPais) => onChange({ codigoPais, whatsapp: '' })}
                    value={datos.whatsapp}
                    onChange={(whatsapp) => onChange({ whatsapp })}
                    estilos={estilosCampoConversacion}
                    {...error('whatsapp')}
                />
                <CampoTextoFormulario
                    label="Correo"
                    type="email"
                    autoComplete="email"
                    value={datos.correo}
                    onChange={(correo) => onChange({ correo })}
                    estilos={estilosCampoConversacion}
                    {...error('correo')}
                />
            </Box>
            <Button type="submit" size="large" loading={enviando} sx={{ justifySelf: { sm: 'start' } }}>
                {TEXTOS.datos.boton}
            </Button>
            {errorEnvio && (
                <Typography variant="body2" role="alert" sx={{ color: 'error.main' }}>
                    {errorEnvio}
                </Typography>
            )}
        </Box>
    );
}
