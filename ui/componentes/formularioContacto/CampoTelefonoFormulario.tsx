"use client";

import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { obtenerPaisPorIso } from "./codigosPaisLatam.data";
import { COLOR_ERROR_CAMPO, estilosCampoFormulario, type EstilosCampo } from "./estilosCampo";
import { SelectorPais } from "./SelectorPais";

interface PropsCampoTelefonoFormulario {
    label: string;
    /** ISO del país seleccionado, por ejemplo "PE". */
    codigoPais: string;
    onCodigoPaisChange: (iso: string) => void;
    /** Número nacional, solo dígitos. */
    value: string;
    onChange: (value: string) => void;
    error?: boolean;
    helperText?: string;
    /** Aspecto de los campos. Por defecto, el del formulario de Olivia. */
    estilos?: EstilosCampo;
}

export function CampoTelefonoFormulario({
    label,
    codigoPais,
    onCodigoPaisChange,
    value,
    onChange,
    error = false,
    helperText = "",
    estilos = estilosCampoFormulario,
}: PropsCampoTelefonoFormulario) {
    const pais = obtenerPaisPorIso(codigoPais);
    const maximoDigitos = Math.max(...pais.digitos);

    // El número nacional no admite espacios ni signos: al escribir se descarta
    // todo lo que no sea dígito y se corta en el largo máximo del país.
    const manejarCambioNumero = (entrada: string) => {
        onChange(entrada.replace(/\D/g, "").slice(0, maximoDigitos));
    };

    return (
        <Box>
            <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
                <SelectorPais
                    value={pais.iso}
                    onChange={onCodigoPaisChange}
                    mostrar="codigo"
                    error={error}
                    sx={(theme) => ({
                        ...estilos(theme),
                        width: { xs: 118, sm: 132 },
                        flexShrink: 0,
                    })}
                />

                <TextField
                    fullWidth
                    label={label}
                    value={value}
                    onChange={(event) => manejarCambioNumero(event.target.value)}
                    autoComplete="tel-national"
                    inputMode="numeric"
                    error={error}
                    sx={estilos}
                    slotProps={{
                        htmlInput: {
                            maxLength: maximoDigitos,
                            "aria-describedby": helperText
                                ? "ayuda-whatsapp"
                                : undefined,
                        },
                    }}
                />
            </Box>

            {helperText && (
                <Typography
                    id="ayuda-whatsapp"
                    variant="body2"
                    sx={{
                        mx: 2,
                        mt: 0.8,
                        fontSize: "0.75rem",
                        color: error ? COLOR_ERROR_CAMPO : "text.secondary",
                    }}
                >
                    {helperText}
                </Typography>
            )}
        </Box>
    );
}
