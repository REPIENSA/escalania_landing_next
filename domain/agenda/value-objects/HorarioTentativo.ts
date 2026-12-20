import { ErrorDeDominio } from '@/domain/shared/errors/ErrorDeDominio';
import { esDiaHabil, esDiaValido, FRANJAS, sumarDias } from '../services/calendario';

/** Cuántos días y cuántas horas propone cada persona. */
export const OPCIONES_POR_HORARIO = 2;
/** Cuántos días hábiles se ofrecen: una semana de trabajo. */
export const DIAS_OFRECIDOS = 5;
/** Hasta cuándo se acepta un día: los ofrecidos, más fines de semana y feriados de por medio. */
const DIAS_DE_MARGEN = 14;

/**
 * Dos días y dos horas en que la persona podría reunirse. No reserva nada:
 * el equipo confirma uno o propone otro.
 */
export class HorarioTentativo {
    public readonly dias: string[];
    public readonly franjas: number[];

    /** `hoy` llega de afuera para que la regla se pueda comprobar con cualquier fecha. */
    constructor(dias: string[], franjas: number[], hoy: string) {
        const diasUnicos = [...new Set(dias)].sort();
        const franjasUnicas = [...new Set(franjas)].sort((a, b) => a - b);

        if (diasUnicos.length !== OPCIONES_POR_HORARIO) {
            throw new ErrorDeDominio('Elige dos días en que podrías reunirte.');
        }

        if (franjasUnicas.length !== OPCIONES_POR_HORARIO) {
            throw new ErrorDeDominio('Elige dos horarios en que podrías reunirte.');
        }

        const limite = sumarDias(hoy, DIAS_DE_MARGEN);
        const sonDiasOfrecidos = diasUnicos.every(
            (dia) => esDiaValido(dia) && esDiaHabil(dia) && dia >= hoy && dia <= limite
        );
        if (!sonDiasOfrecidos) {
            throw new ErrorDeDominio('Uno de los días ya no está disponible. Recarga la página y elige otro.');
        }

        if (!franjasUnicas.every((inicio) => FRANJAS.some((franja) => franja.inicio === inicio))) {
            throw new ErrorDeDominio('Uno de los horarios no está disponible. Elige otro.');
        }

        this.dias = diasUnicos;
        this.franjas = franjasUnicas;
    }
}
