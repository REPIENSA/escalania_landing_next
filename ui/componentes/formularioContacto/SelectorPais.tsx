"use client";

import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import type { SxProps, Theme } from "@mui/material/styles";

import { CODIGOS_PAIS_LATAM, obtenerPaisPorIso } from "./codigosPaisLatam.data";

interface PropsSelectorPais {
    /** ISO del país seleccionado, por ejemplo "PE". */
    value: string;
    onChange: (iso: string) => void;
    /** Qué acompaña a la bandera: el código telefónico o el nombre del país. */
    mostrar: "codigo" | "nombre";
    error?: boolean;
    sx?: SxProps<Theme>;
}

/** Lista de países de Latinoamérica con su bandera. */
export function SelectorPais({ value, onChange, mostrar, error = false, sx }: PropsSelectorPais) {
    return (
        <TextField
            select
            value={value}
            onChange={(event) => onChange(event.target.value)}
            error={error}
            sx={sx}
            slotProps={{
                // Sin etiqueta visible (la bandera ya se explica sola), pero el
                // lector de pantalla necesita saber qué es. Va en htmlInput para
                // que aterrice en el combobox y no en el div contenedor.
                htmlInput: { "aria-label": "País" },
                select: {
                    renderValue: (seleccionado) => {
                        const elegido = obtenerPaisPorIso(String(seleccionado));
                        return `${elegido.bandera} ${elegido[mostrar]}`;
                    },
                    MenuProps: {
                        slotProps: {
                            paper: { sx: { maxHeight: 320 } },
                        },
                    },
                },
            }}
        >
            {CODIGOS_PAIS_LATAM.map((opcion) => (
                <MenuItem key={opcion.iso} value={opcion.iso}>
                    <Box component="span" sx={{ mr: 1 }} aria-hidden="true">
                        {opcion.bandera}
                    </Box>
                    {opcion.nombre}
                    {mostrar === "codigo" && (
                        <Box component="span" sx={{ ml: 1, opacity: 0.6 }}>
                            {opcion.codigo}
                        </Box>
                    )}
                </MenuItem>
            ))}
        </TextField>
    );
}
