export interface SolicitarReunionEntradaDto {
    nombreApellidos: string;
    correo: string;
    /** Con el código de país, por ejemplo "+51 987654321". */
    whatsapp: string;
    /** Id de uno de los intereses de `domain/agenda/value-objects/Interes`. */
    interes: string;
    detalle: string;
    ubicacion: { pais: string; ciudad: string } | null;
    /** Como "AAAA-MM-DD". */
    dias: string[];
    /** Hora de inicio en formato de 24, hora de Perú. */
    franjas: number[];
}
