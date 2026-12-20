const USUARIO = /^@?[\w.]{2,30}$/;
const ENLACE = /^(https?:\/\/)?(www\.)?(instagram|tiktok)\.com\/@?[\w.]{2,30}\/?(\?.*)?$/i;

/** Si un texto es una cuenta de Instagram o TikTok: "@minegocio", "minegocio" o su enlace. */
export function esCuentaDeRedSocial(texto: string): boolean {
    const cuenta = texto.trim();
    return USUARIO.test(cuenta) || ENLACE.test(cuenta);
}
