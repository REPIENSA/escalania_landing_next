'use client';

import { Autocomplete, Box, TextField, Typography } from '@mui/material';
import { SelectorPais } from '@/ui/componentes/formularioContacto/SelectorPais';
import type { Acento } from '@/ui/componentes/servicio/acento';
import { ciudadesDe, ciudadesPrincipalesDe } from '../ciudades.data';
import { TEXTOS } from '../conversacion.data';
import { estilosCampoConversacion } from '../estilosCampoConversacion';
import { Opcion } from '../Opcion';

interface PropsCampoUbicacion {
    /** ISO del país. */
    pais: string;
    ciudad: string;
    /** Qué falta, o un texto vacío. */
    error: string;
    acento: Acento;
    onChange: (cambios: { pais?: string; ciudad?: string }) => void;
}

/** País con su bandera y ciudad: las más grandes a un toque, y las demás al escribir. */
export function CampoUbicacion({ pais, ciudad, error, acento, onChange }: PropsCampoUbicacion) {
    return (
        <Box sx={{ display: 'grid', gap: 2 }}>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '240px 1fr' } }}>
                <SelectorPais
                    value={pais}
                    onChange={(iso) => onChange({ pais: iso, ciudad: '' })}
                    mostrar="nombre"
                    sx={estilosCampoConversacion}
                />
                <Autocomplete
                    freeSolo
                    options={ciudadesDe(pais)}
                    inputValue={ciudad}
                    onInputChange={(_, valor) => onChange({ ciudad: valor })}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            label={TEXTOS.detalle.ciudad}
                            error={Boolean(error)}
                            helperText={error}
                            sx={estilosCampoConversacion}
                        />
                    )}
                />
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ mr: 1 }}>
                    {TEXTOS.detalle.ciudades}
                </Typography>
                {ciudadesPrincipalesDe(pais).map((opcion) => (
                    <Opcion
                        key={opcion}
                        forma="linea"
                        acento={acento}
                        elegida={ciudad === opcion}
                        onClick={() => onChange({ ciudad: ciudad === opcion ? '' : opcion })}
                    >
                        {opcion}
                    </Opcion>
                ))}
            </Box>
        </Box>
    );
}
