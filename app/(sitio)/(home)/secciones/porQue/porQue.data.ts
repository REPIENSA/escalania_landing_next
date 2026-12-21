export const POR_QUE = {
    titulo: '¿Por qué Escalania?',
    texto: 'Porque no te vendemos herramientas sueltas ni horas de trabajo. Construimos áreas completas de tu empresa con inteligencia artificial, y las hacemos crecer contigo.',
} as const;

export interface RazonPorQue {
    id: string;
    titulo: string;
    texto: string;
    /** Imagen en 4:3, en public/imagenes/por-que/ (fotos gratuitas de Magnific). */
    imagen: string;
    /** Qué muestra la foto, para Google Imágenes y lectores de pantalla. */
    imagenAlt: string;
}

export const RAZONES: RazonPorQue[] = [
    {
        id: 'oficinas',
        titulo: 'Pensamos en oficinas, no en herramientas.',
        texto: 'Cada oficina es un equipo de agentes especializados que se reparten el trabajo como lo haría un área de tu empresa: uno investiga, otro escribe, otro revisa y otro entrega. Tú no armas nada; recibes el trabajo hecho.',
        imagen: '/imagenes/por-que/oficina-moderna.webp',
        imagenAlt: 'Oficina moderna con escritorios, computadoras y mucha luz natural',
    },
    {
        id: 'tecnologia',
        titulo: 'Tecnología de punta, sin que tengas que aprenderla.',
        texto: 'La inteligencia artificial cambia cada mes. Nosotros probamos los modelos nuevos, elegimos los que mejor funcionan para cada tarea y los ponemos a trabajar en tu oficina. Tu negocio siempre corre con lo último, sin que tú cambies nada.',
        imagen: '/imagenes/por-que/ojo-ia.webp',
        imagenAlt: 'Ojo humano con las letras AI y gráficos digitales reflejados en el iris',
    },
    {
        id: 'crecer',
        titulo: 'Hoy una oficina, mañana tu empresa entera.',
        texto: 'Empezamos por donde más te duele: el contenido, las ventas o la reputación. Cuando esa oficina funciona, sumamos la siguiente. La idea es que cada área repetitiva de tu negocio tenga agentes trabajando, y que tu equipo se dedique a lo que solo las personas pueden hacer.',
        imagen: '/imagenes/por-que/realidad-virtual.webp',
        imagenAlt: 'Mujer con lentes de realidad virtual levantando los brazos',
    },
];
