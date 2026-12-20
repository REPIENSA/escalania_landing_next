/**
 * Los días y las horas en que podemos reunirnos, siempre en hora de Perú.
 *
 * Los días viajan como texto "AAAA-MM-DD" y se calculan en UTC: así el mismo
 * día no cambia según la zona horaria del visitante o del servidor.
 */

const ZONA_HORARIA = 'America/Lima';

const DIAS_SEMANA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

/** Feriados de Perú con fecha fija, como "MM-DD". Semana Santa cambia cada año y no está. */
const FERIADOS = new Set([
    '01-01', '05-01', '06-07', '06-29', '07-23', '07-28', '07-29', '08-06',
    '08-30', '10-08', '11-01', '12-08', '12-09', '12-25',
]);

/** Las horas que se ofrecen, por su hora de inicio en formato de 24. */
export const FRANJAS = [
    { inicio: 9, etiqueta: '9 a 10 a. m.' },
    { inicio: 10, etiqueta: '10 a 11 a. m.' },
    { inicio: 11, etiqueta: '11 a. m. a 12 m.' },
    { inicio: 12, etiqueta: '12 a 1 p. m.' },
    { inicio: 15, etiqueta: '3 a 4 p. m.' },
    { inicio: 16, etiqueta: '4 a 5 p. m.' },
    { inicio: 17, etiqueta: '5 a 6 p. m.' },
] as const;

export interface PartesDia {
    diaSemana: string;
    numero: number;
    mes: string;
}

const aFecha = (dia: string) => new Date(`${dia}T00:00:00Z`);
const aTexto = (fecha: Date) => fecha.toISOString().slice(0, 10);

export function sumarDias(dia: string, cantidad: number): string {
    const fecha = aFecha(dia);
    fecha.setUTCDate(fecha.getUTCDate() + cantidad);
    return aTexto(fecha);
}

/** Qué día es hoy en Perú. */
export function hoyEnPeru(ahora = new Date()): string {
    // El formato de Canadá es justo AAAA-MM-DD.
    return new Intl.DateTimeFormat('en-CA', { timeZone: ZONA_HORARIA }).format(ahora);
}

export function esDiaValido(dia: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dia)) return false;
    const fecha = aFecha(dia);
    // Comparar de vuelta descarta fechas que no existen, como el 31 de febrero.
    return !Number.isNaN(fecha.getTime()) && aTexto(fecha) === dia;
}

export function esDiaHabil(dia: string): boolean {
    const diaSemana = aFecha(dia).getUTCDay();
    return diaSemana !== 0 && diaSemana !== 6 && !FERIADOS.has(dia.slice(5));
}

/** Los próximos días hábiles, empezando mañana. */
export function proximosDiasHabiles(hoy: string, cantidad: number): string[] {
    const dias: string[] = [];
    for (let dia = sumarDias(hoy, 1); dias.length < cantidad; dia = sumarDias(dia, 1)) {
        if (esDiaHabil(dia)) dias.push(dia);
    }
    return dias;
}

export function partesDelDia(dia: string): PartesDia {
    const fecha = aFecha(dia);
    return {
        diaSemana: DIAS_SEMANA[fecha.getUTCDay()],
        numero: fecha.getUTCDate(),
        mes: MESES[fecha.getUTCMonth()],
    };
}

/** "lunes 21 de diciembre". */
export function describirDia(dia: string): string {
    const { diaSemana, numero, mes } = partesDelDia(dia);
    return `${diaSemana} ${numero} de ${mes}`;
}

/** "de 3 a 4 p. m.". */
export function describirFranja(inicio: number): string {
    const franja = FRANJAS.find((opcion) => opcion.inicio === inicio);
    return franja ? `de ${franja.etiqueta}` : '';
}
