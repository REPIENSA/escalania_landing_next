'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    Box,
    Button,
    Collapse,
    Drawer,
    IconButton,
    List,
    ListItemButton,
    ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { colores } from '@/ui/tema/colores';
import { CTA_HEADER, ITEMS_NAVEGACION } from './navegacion.data';
import { ContenidoOpcion } from './ContenidoOpcion';
import { esActiva } from './MenuDesplegable';

interface PropsMenuMovil {
    rutaActual: string;
}

const estilosItemMovil = (activo: boolean) => ({
    borderRadius: 2,
    px: 2,
    py: 1.5,
    color: 'escalania.textoSobreClaro',
    backgroundColor: activo ? 'escalania.superficieClara' : 'transparent',
    '& .MuiListItemText-primary': {
        fontSize: '1.05rem',
        fontWeight: activo ? 600 : 500,
    },
});

/** Botón hamburguesa y panel lateral con la navegación (pantallas pequeñas). */
export function MenuMovil({ rutaActual }: PropsMenuMovil) {
    const [abierto, setAbierto] = useState(false);
    // Etiqueta de la sección desplegada; solo una abierta a la vez.
    const [seccionAbierta, setSeccionAbierta] = useState<string | null>(null);

    const cerrar = () => setAbierto(false);
    const alternarSeccion = (etiqueta: string) =>
        setSeccionAbierta((actual) => (actual === etiqueta ? null : etiqueta));

    return (
        <>
            <IconButton
                onClick={() => setAbierto(true)}
                aria-label="Abrir menú"
                sx={{ color: 'escalania.textoSobreOscuro' }}
            >
                <MenuIcon />
            </IconButton>

            <Drawer
                anchor="right"
                open={abierto}
                onClose={cerrar}
                slotProps={{
                    paper: {
                        sx: {
                            width: 'min(360px, 90vw)',
                            display: 'flex',
                            flexDirection: 'column',
                            px: 2,
                            py: 2,
                        },
                    },
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
                    <IconButton onClick={cerrar} aria-label="Cerrar menú" sx={{ color: 'escalania.textoSobreClaro' }}>
                        <CloseIcon />
                    </IconButton>
                </Box>

                <List component="nav" aria-label="Navegación principal" sx={{ flexGrow: 1, p: 0 }}>
                    {ITEMS_NAVEGACION.map((item) => {
                        if (!item.subitems) {
                            const activo = rutaActual === item.href;
                            return (
                                <ListItemButton
                                    key={item.etiqueta}
                                    component={Link}
                                    href={item.href ?? '/'}
                                    onClick={cerrar}
                                    sx={estilosItemMovil(activo)}
                                >
                                    <ListItemText primary={item.etiqueta} />
                                </ListItemButton>
                            );
                        }

                        const desplegado = seccionAbierta === item.etiqueta;
                        const activo = item.subitems.some((subitem) => esActiva(subitem, rutaActual));

                        return (
                            <Box key={item.etiqueta}>
                                <ListItemButton
                                    onClick={() => alternarSeccion(item.etiqueta)}
                                    aria-expanded={desplegado}
                                    sx={estilosItemMovil(activo && !desplegado)}
                                >
                                    <ListItemText primary={item.etiqueta} />
                                    <ExpandMoreIcon
                                        sx={{
                                            transition: 'transform 0.25s ease',
                                            transform: desplegado ? 'rotate(180deg)' : 'none',
                                        }}
                                    />
                                </ListItemButton>

                                <Collapse in={desplegado} timeout="auto" unmountOnExit>
                                    <List disablePadding sx={{ pl: 2, pb: 1 }}>
                                        {item.subitems.map((subitem) => {
                                            const subitemActivo = esActiva(subitem, rutaActual);

                                            return (
                                                <ListItemButton
                                                    key={subitem.etiqueta}
                                                    component={Link}
                                                    href={subitem.href}
                                                    onClick={cerrar}
                                                    sx={{
                                                        ...estilosItemMovil(subitemActivo),
                                                        py: 1.25,
                                                        '&:hover, &:active': {
                                                            color: 'escalania.textoSobreOscuro',
                                                            backgroundColor: 'escalania.fondoOscuro',
                                                        },
                                                    }}
                                                >
                                                    <ContenidoOpcion opcion={subitem} />
                                                </ListItemButton>
                                            );
                                        })}
                                    </List>
                                </Collapse>
                            </Box>
                        );
                    })}
                </List>

                <Button href={CTA_HEADER.href} onClick={cerrar} fullWidth sx={{ mt: 2, '--relleno': colores.superficieClara }}>
                    {CTA_HEADER.etiqueta}
                </Button>
            </Drawer>
        </>
    );
}
