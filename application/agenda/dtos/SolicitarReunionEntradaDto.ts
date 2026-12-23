export interface SolicitarReunionEntradaDto {
    nombreApellidos: string;
    correo: string;
    /** Con el código de país, por ejemplo "+51 987654321". */
    whatsapp: string;
    empresa: string;
    /** Id de uno de los intereses de `domain/agenda/value-objects/Interes`: desde qué página llegó. */
    interes: string;
}
