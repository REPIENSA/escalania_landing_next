import type { DatosCorreo } from '@/ui/componentes/capturas/CapturaCorreo';

/** Nombre accesible de la pieza bajo la portada. */
export const ETIQUETA_CONVERSACION = 'Del primer correo a la reunión';

/**
 * La historia de un cliente nuevo en tres capturas, con una empresa
 * inventada (Café Andino): el correo que sale, la respuesta de la dueña y
 * la reunión que ella misma acepta.
 */
export const CORREO_ENVIADO: DatosCorreo & { cuerpo: string } = {
    asunto: 'Andrea, Barranco ya tiene fama',
    remitente: 'Tú',
    para: 'andrea@cafeandino.pe',
    hora: 'Lunes, 9:12 a. m.',
    carpeta: 'Enviados',
    cuerpo: 'Hola, Andrea. Su video del tostado ya pasa las 180 mil reproducciones, y en Barranco sus clientes les dan 4,8 con más de 1.200 opiniones. Por eso nos llamó la atención San Isidro…',
};

export const CORREO_RESPUESTA: DatosCorreo & { cuerpo: string } = {
    asunto: 'Re: Andrea, Barranco ya tiene fama',
    remitente: 'Andrea Salas',
    para: 'mí',
    hora: 'Lunes, 11:47 a. m.',
    carpeta: 'Recibidos',
    cuerpo: 'Hola. Abrimos Miraflores en enero y lo de San Isidro es justo lo que nos quita el sueño. Cuénteme cómo sería. ¿Le va bien el jueves a las 10?',
};

export const REUNION = {
    app: 'Calendario',
    titulo: 'Café Andino y tu_marca',
    fecha: 'Jueves, 10:00 a 10:30 a. m.',
    lugar: 'Videollamada',
    invitados: [
        { nombre: 'Andrea Salas', estado: 'Aceptó' },
        { nombre: 'Tú', estado: 'Organizador' },
    ],
} as const;
