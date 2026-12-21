/** Textos de la portada de Nosotros. */
export const PORTADA_NOSOTROS = {
    titular: 'No nacimos con la IA.',
    bajada: 'Somos una empresa de software en Perú con más de 15 años desarrollando sistemas a la medida, aplicativos móviles y activos digitales. Cuando llegó la inteligencia artificial, nos rediseñamos. Pusimos toda nuestra experiencia en arquitectura de software, ingeniería y procesos al servicio de algo nuevo: oficinas virtuales donde trabajan agentes de IA que producen, atienden y venden para tu negocio.',
    /** Frase chica que une la captura del código con la de la oficina. */
    union: 'El mismo oficio, ahora en oficinas virtuales a tu medida.',
} as const;

/** Qué es cada pedazo de código, para pintarlo como lo pinta un editor. */
export type TipoCodigo = 'texto' | 'comentario' | 'palabraClave' | 'funcion' | 'tipo' | 'variable' | 'cadena';

/** Una línea es una lista de pedazos: [tipo, texto]. */
export type LineaCodigo = [TipoCodigo, string][];

export const CAPTURA_EDITOR: { archivo: string; lineas: LineaCodigo[] } = {
    archivo: 'agenda.ts',
    /**
     * Una función de agenda como las que escribimos durante años, y que hoy
     * hace Olivia en el chat de al lado: busca horarios, reserva y recuerda.
     */
    lineas: [
        [['comentario', '// Sistema de citas a la medida']],
        [
            ['palabraClave', 'export async function '],
            ['funcion', 'agendarCita'],
            ['texto', '('],
            ['variable', 'cliente'],
            ['texto', ': '],
            ['tipo', 'Cliente'],
            ['texto', ') {'],
        ],
        [
            ['palabraClave', '  const '],
            ['variable', 'horarios'],
            ['texto', ' = '],
            ['palabraClave', 'await '],
            ['funcion', 'buscarLibres'],
            ['texto', '('],
            ['cadena', "'sábado'"],
            ['texto', ');'],
        ],
        [
            ['palabraClave', '  const '],
            ['variable', 'elegido'],
            ['texto', ' = '],
            ['palabraClave', 'await '],
            ['variable', 'cliente'],
            ['texto', '.'],
            ['funcion', 'elegir'],
            ['texto', '('],
            ['variable', 'horarios'],
            ['texto', ');'],
        ],
        [
            ['palabraClave', '  await '],
            ['variable', 'calendario'],
            ['texto', '.'],
            ['funcion', 'reservar'],
            ['texto', '('],
            ['variable', 'elegido'],
            ['texto', ');'],
        ],
        [
            ['palabraClave', '  await '],
            ['funcion', 'recordar'],
            ['texto', '('],
            ['variable', 'cliente'],
            ['texto', ', '],
            ['cadena', "'viernes'"],
            ['texto', ');'],
        ],
        [
            ['palabraClave', '  return '],
            ['variable', 'elegido'],
            ['texto', ';'],
        ],
        [['texto', '}']],
    ],
};
