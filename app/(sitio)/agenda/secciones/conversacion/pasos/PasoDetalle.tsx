'use client';

import { useState, type FormEvent } from 'react';
import { Box, Button, TextField } from '@mui/material';
import { LARGO_MAXIMO_DETALLE } from '@/domain/agenda/value-objects/Detalle';
import { pideUbicacion, type IdInteres } from '@/domain/agenda/value-objects/Interes';
import { MENSAJES, TEXTOS } from '../conversacion.data';
import { estilosCampoConversacion } from '../estilosCampoConversacion';
import type { DetalleRespondido } from '../useConversacion';
import { validarDetalle } from '../validarDetalle';
import { CampoUbicacion } from './CampoUbicacion';

interface PropsPasoDetalle {
    interes: IdInteres;
    detalle: DetalleRespondido;
    onChange: (cambios: Partial<DetalleRespondido>) => void;
    onContinuar: () => void;
}

/** La respuesta a la pregunta propia de cada mensaje. Es obligatoria. */
export function PasoDetalle({ interes, detalle, onChange, onContinuar }: PropsPasoDetalle) {
    const { campo, acento } = MENSAJES[interes];

    // Los errores aparecen al primer intento de continuar y desde ahí se corrigen mientras escribe.
    const [intentoContinuar, setIntentoContinuar] = useState(false);
    const errores = validarDetalle(interes, detalle);
    const errorVisible = (error: string) => (intentoContinuar ? error : '');

    const manejarEnvio = (evento: FormEvent) => {
        evento.preventDefault();
        setIntentoContinuar(true);
        if (!errores.texto && !errores.ciudad) onContinuar();
    };

    return (
        <Box component="form" onSubmit={manejarEnvio} noValidate sx={{ display: 'grid', gap: 2 }}>
            <TextField
                fullWidth
                label={campo.etiqueta}
                value={detalle.texto}
                onChange={(evento) => onChange({ texto: evento.target.value })}
                error={Boolean(errorVisible(errores.texto))}
                helperText={errorVisible(errores.texto)}
                multiline={campo.largo}
                minRows={campo.largo ? 3 : undefined}
                slotProps={{ htmlInput: { maxLength: LARGO_MAXIMO_DETALLE } }}
                sx={estilosCampoConversacion}
            />
            {pideUbicacion(interes) && (
                <CampoUbicacion
                    pais={detalle.pais}
                    ciudad={detalle.ciudad}
                    error={errorVisible(errores.ciudad)}
                    acento={acento}
                    onChange={onChange}
                />
            )}
            <Button type="submit" size="large" sx={{ justifySelf: { sm: 'start' } }}>
                {TEXTOS.detalle.boton}
            </Button>
        </Box>
    );
}
