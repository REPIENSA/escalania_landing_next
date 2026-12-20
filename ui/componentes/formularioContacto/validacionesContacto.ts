import { describirDigitos, type CodigoPais } from "./codigosPaisLatam.data";

/** Cada función devuelve el mensaje de error, o un texto vacío si el valor sirve. */

export function validarNombreApellidos(value: string): string {
    const valor = value.trim();
    if (!valor) return "El nombre y apellidos es obligatorio.";
    if (valor.length < 3) return "El nombre y apellidos debe tener al menos 3 caracteres.";
    return "";
}

export function validarCorreo(value: string): string {
    const valor = value.trim();
    if (!valor) return "El correo es obligatorio.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return "Ingresa un correo válido.";
    return "";
}

/** El campo solo deja escribir dígitos: basta con que el largo sirva para el país. */
export function validarWhatsapp(value: string, pais: CodigoPais): string {
    const valor = value.trim();
    if (!valor) return "El WhatsApp es obligatorio.";
    if (!pais.digitos.includes(valor.length)) {
        return `El número de ${pais.nombre} debe tener ${describirDigitos(pais.digitos)}.`;
    }
    return "";
}
