'use client';

import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import type { IdInteres } from '@/domain/agenda/value-objects/Interes';
import { Seccion } from '@/ui/componentes/Seccion';
import { tamanos } from '@/ui/tema/tamanos';
import { Confirmacion } from './Confirmacion';
import { MENSAJES, TEXTOS } from './conversacion.data';
import { Encabezado } from './Encabezado';
import { enviarSolicitud } from './enviarSolicitud';
import { fraseDetalle, fraseHorario, primerNombre, resumirLoElegido } from './frases';
import { PasoDatos } from './pasos/PasoDatos';
import { PasoDetalle } from './pasos/PasoDetalle';
import { PasoHorario } from './pasos/PasoHorario';
import { PasoMensaje } from './pasos/PasoMensaje';
import { RespuestasDadas } from './RespuestasDadas';
import { Turno } from './Turno';
import { useConversacion, yaPaso, type Paso } from './useConversacion';

interface PropsConversacion {
    /** El mensaje de quien llega desde la página de un equipo. */
    interesInicial: IdInteres | null;
    /** Días hábiles para proponer, como "AAAA-MM-DD". */
    diasDisponibles: string[];
}

/**
 * La conversación completa, en negro. Elige un mensaje y desde ahí cada
 * respuesta queda arriba y aparece la pregunta que sigue; siempre se puede
 * volver atrás. Al enviar, todo se reemplaza por lo que entendimos.
 */
export function Conversacion({ interesInicial, diasDisponibles }: PropsConversacion) {
    const [estado, despachar] = useConversacion(interesInicial);
    const { paso, interes, detalle, dias, franjas, datos } = estado;

    // Solo se mueve el foco cuando la persona ya empezó a responder, no al abrir la página.
    const [empezo, setEmpezo] = useState(false);
    const avanzar = () => {
        setEmpezo(true);
        despachar({ tipo: 'avanzar' });
    };
    const retroceder = () => {
        setEmpezo(true);
        despachar({ tipo: 'retroceder' });
    };

    // Cada paso se lee desde arriba, donde está el avance.
    useEffect(() => {
        if (empezo) window.scrollTo({ top: 0 });
    }, [empezo, paso]);

    if (paso === 'mensaje' || !interes) {
        return (
            <Seccion tono="oscuro" sx={ESTILOS_SECCION}>
                <Box sx={ESTILOS_COLUMNA}>
                    <Encabezado paso="mensaje" />
                    <PasoMensaje
                        elegido={interes}
                        onElegir={(elegido) => {
                            setEmpezo(true);
                            despachar({ tipo: 'elegirMensaje', interes: elegido });
                        }}
                    />
                </Box>
            </Seccion>
        );
    }

    const mensaje = MENSAJES[interes];
    const { acento } = mensaje;

    const enviar = async () => {
        const error = await enviarSolicitud(estado);
        if (!error) avanzar();
        return error;
    };

    const respuestas: { paso: Paso; texto: string }[] = [
        { paso: 'mensaje', texto: mensaje.texto },
        { paso: 'detalle', texto: fraseDetalle(detalle) },
        { paso: 'horario', texto: fraseHorario(dias, franjas) },
    ];

    return (
        <Seccion tono="oscuro" sx={ESTILOS_SECCION}>
            <Box sx={ESTILOS_COLUMNA}>
                <Encabezado paso={paso} />

                {paso !== 'enviado' && (
                    <RespuestasDadas
                        respuestas={respuestas.filter((respuesta) => yaPaso(estado, respuesta.paso)).map(({ texto }) => texto)}
                        onVolver={retroceder}
                    />
                )}

                {paso === 'detalle' && (
                    <Turno key={paso} pregunta={mensaje.pregunta} instruccion={TEXTOS.detalle.instruccion} enfocar={empezo}>
                        <PasoDetalle
                            mensaje={mensaje}
                            detalle={detalle}
                            onChange={(cambios) => despachar({ tipo: 'cambiarDetalle', cambios })}
                            onContinuar={avanzar}
                        />
                    </Turno>
                )}

                {paso === 'horario' && (
                    <Turno
                        key={paso}
                        pregunta={interes === 'alianza' ? TEXTOS.horario.preguntaCafe : TEXTOS.horario.pregunta}
                        instruccion={TEXTOS.horario.instruccion}
                        enfocar
                    >
                        <PasoHorario
                            diasDisponibles={diasDisponibles}
                            dias={dias}
                            franjas={franjas}
                            acento={acento}
                            onAlternarDia={(dia) => despachar({ tipo: 'alternarDia', dia })}
                            onAlternarFranja={(franja) => despachar({ tipo: 'alternarFranja', franja })}
                            onContinuar={avanzar}
                        />
                    </Turno>
                )}

                {paso === 'datos' && (
                    <Turno key={paso} pregunta={TEXTOS.datos.pregunta} instruccion={TEXTOS.datos.instruccion} enfocar>
                        <PasoDatos
                            datos={datos}
                            onChange={(cambios) => despachar({ tipo: 'cambiarDatos', cambios })}
                            onEnviar={enviar}
                        />
                    </Turno>
                )}

                {paso === 'enviado' && (
                    <Confirmacion
                        nombre={primerNombre(datos.nombreApellidos)}
                        resumen={resumirLoElegido(estado)}
                    />
                )}
            </Box>
        </Seccion>
    );
}

/** El ancho de la conversación y el aire entre sus partes, iguales en todos los pasos. */
const ESTILOS_COLUMNA = {
    maxWidth: 860,
    mx: 'auto',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: { xs: 4, md: 6 },
};

/** Llena la pantalla aunque la pregunta sea corta: es la única sección de la página. */
const ESTILOS_SECCION = {
    pt: { xs: 8, md: 12 },
    pb: { xs: 8, md: 12 },
    minHeight: {
        xs: `calc(100svh - ${tamanos.altoHeader.xs}px)`,
        md: `calc(100svh - ${tamanos.altoHeader.md}px)`,
    },
};
