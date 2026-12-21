export const COMO_TRABAJAMOS = {
    titulo: 'Así empezamos contigo.',
    texto: 'Del primer contacto a tu oficina trabajando, sin que tengas que aprender nada de inteligencia artificial.',
} as const;

export interface Paso {
    id: string;
    titulo: string;
    texto: string;
}

/** Los pasos en orden. El número de cada uno sale de su posición. */
export const PASOS: Paso[] = [
    {
        id: 'diagnostico',
        titulo: 'Haces tu diagnóstico',
        texto: 'Respondes 7 preguntas y en 3 minutos ves dónde estás perdiendo clientes.',
    },
    {
        id: 'radiografia',
        titulo: 'Radiografía de tu negocio',
        texto: 'En una semana levantamos toda la información: tus clientes, tus canales y dónde se te escapan las ventas.',
    },
    {
        id: 'armado',
        titulo: 'Armamos tu oficina',
        texto: 'Diseñamos tus agentes a la medida de lo que encontramos, con tu marca, tu tono y tus cuentas.',
    },
    {
        id: 'marcha',
        titulo: 'Afinamos y la encendemos',
        texto: 'Nos das tu opinión, ajustamos cada detalle y tu oficina arranca a trabajar.',
    },
    {
        id: 'trabajo',
        titulo: 'Tu oficina 24/7',
        texto: 'Vende, publica y atiende todos los días, sin horario ni feriados, y cada mes te mostramos los resultados.',
    },
];
