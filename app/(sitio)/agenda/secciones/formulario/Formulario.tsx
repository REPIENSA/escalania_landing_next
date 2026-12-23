'use client';

import { useState, type FormEvent } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { LARGO_MAXIMO_EMPRESA } from '@/domain/agenda/value-objects/NombreEmpresa';
import { CampoTelefonoFormulario } from '@/ui/componentes/formularioContacto/CampoTelefonoFormulario';
import { CampoTextoFormulario } from '@/ui/componentes/formularioContacto/CampoTextoFormulario';
import { obtenerPaisPorIso } from '@/ui/componentes/formularioContacto/codigosPaisLatam.data';
import {
    validarCorreo,
    validarNombreApellidos,
    validarWhatsapp,
} from '@/ui/componentes/formularioContacto/validacionesContacto';
import type { DatosAgenda } from './enviarSolicitud';
import { estilosCampoAgenda } from './estilosCampoAgenda';
import { FORMULARIO } from './formulario.data';

interface PropsFormulario {
    datos: DatosAgenda;
    onChange: (cambios: Partial<DatosAgenda>) => void;
    /** Envía todo. Devuelve el mensaje de error, o un texto vacío si llegó bien. */
    onEnviar: () => Promise<string>;
}

function validarEmpresa(value: string): string {
    const valor = value.trim();
    if (!valor) return 'El nombre de tu empresa es obligatorio.';
    if (valor.length < 2) return 'El nombre de tu empresa debe tener al menos 2 caracteres.';
    return '';
}

const validar = (datos: DatosAgenda) => ({
    nombreApellidos: validarNombreApellidos(datos.nombreApellidos),
    correo: validarCorreo(datos.correo),
    whatsapp: validarWhatsapp(datos.whatsapp, obtenerPaisPorIso(datos.codigoPais)),
    empresa: validarEmpresa(datos.empresa),
});

/** Los cuatro campos, uno debajo de otro, y el botón de enviar a todo el ancho. */
export function Formulario({ datos, onChange, onEnviar }: PropsFormulario) {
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
                label={FORMULARIO.campos.nombre}
                autoComplete="name"
                value={datos.nombreApellidos}
                onChange={(nombreApellidos) => onChange({ nombreApellidos })}
                estilos={estilosCampoAgenda}
                {...error('nombreApellidos')}
            />
            <CampoTextoFormulario
                label={FORMULARIO.campos.correo}
                type="email"
                autoComplete="email"
                value={datos.correo}
                onChange={(correo) => onChange({ correo })}
                estilos={estilosCampoAgenda}
                {...error('correo')}
            />
            <CampoTelefonoFormulario
                label={FORMULARIO.campos.whatsapp}
                codigoPais={datos.codigoPais}
                onCodigoPaisChange={(codigoPais) => onChange({ codigoPais, whatsapp: '' })}
                value={datos.whatsapp}
                onChange={(whatsapp) => onChange({ whatsapp })}
                estilos={estilosCampoAgenda}
                {...error('whatsapp')}
            />
            <CampoTextoFormulario
                label={FORMULARIO.campos.empresa}
                autoComplete="organization"
                value={datos.empresa}
                onChange={(empresa) => onChange({ empresa: empresa.slice(0, LARGO_MAXIMO_EMPRESA) })}
                estilos={estilosCampoAgenda}
                {...error('empresa')}
            />
            <Button type="submit" size="large" loading={enviando} sx={{ mt: 1 }}>
                {FORMULARIO.boton}
            </Button>
            {errorEnvio && (
                <Typography variant="body2" role="alert" sx={{ color: 'error.main' }}>
                    {errorEnvio}
                </Typography>
            )}
        </Box>
    );
}
