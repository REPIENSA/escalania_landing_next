'use client';

import { useId, useState } from 'react';
import type { MouseEvent } from 'react';
import Link from 'next/link';
import { Box, Button, Popover } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import type { OpcionMenu } from './navegacion.data';
import { ContenidoOpcion } from './ContenidoOpcion';
import { estilosEnlaceHeader } from './estilosEnlaceHeader';

interface PropsMenuDesplegable {
    etiqueta: string;
    subitems: OpcionMenu[];
    /** Ruta actual, para resaltar el item cuando una de sus opciones está activa. */
    rutaActual: string;
}

/**
 * Item del header que abre un panel blanco con las opciones una debajo de
 * otra (escritorio). Todo en blanco y negro, sin acentos.
 */
export function MenuDesplegable({ etiqueta, subitems, rutaActual }: PropsMenuDesplegable) {
    const [ancla, setAncla] = useState<HTMLElement | null>(null);
    const idPanel = useId();
    const abierto = Boolean(ancla);
    const activo = subitems.some((subitem) => esActiva(subitem, rutaActual));

    const abrir = (evento: MouseEvent<HTMLElement>) => setAncla(evento.currentTarget);
    const cerrar = () => setAncla(null);

    return (
        <>
            <Button
                variant="text"
                onClick={abrir}
                endIcon={<KeyboardArrowDownIcon />}
                aria-haspopup="true"
                aria-expanded={abierto}
                aria-controls={abierto ? idPanel : undefined}
                sx={[
                    estilosEnlaceHeader(activo),
                    {
                        '& .MuiButton-endIcon': {
                            ml: 0.25,
                            transition: 'transform 0.25s ease',
                            transform: abierto ? 'rotate(180deg)' : 'none',
                        },
                    },
                ]}
            >
                {etiqueta}
            </Button>

            <Popover
                id={idPanel}
                anchorEl={ancla}
                open={abierto}
                onClose={cerrar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                slotProps={{
                    paper: {
                        elevation: 0,
                        sx: {
                            mt: 3.25,
                            p: 1,
                            width: 320,
                            maxWidth: 'calc(100vw - 32px)',
                            borderRadius: 4,
                            border: '1px solid',
                            borderColor: 'escalania.bordeSobreClaro',
                            backgroundColor: 'escalania.fondoClaro',
                            boxShadow: 'none',
                        },
                    },
                }}
            >
                <Box
                    component="nav"
                    aria-label={etiqueta}
                    sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}
                >
                    {subitems.map((subitem) => {
                        const subitemActivo = esActiva(subitem, rutaActual);
                        const estilos = {
                            display: 'block',
                            px: 2,
                            py: 1.5,
                            borderRadius: 3,
                            textDecoration: 'none',
                            color: 'escalania.textoSobreClaro',
                            backgroundColor: subitemActivo ? 'escalania.superficieClara' : 'transparent',
                            transition: 'background-color 0.2s ease, color 0.2s ease',
                        };

                        return (
                            <Box
                                key={subitem.etiqueta}
                                component={Link}
                                href={subitem.href}
                                onClick={cerrar}
                                aria-current={subitemActivo ? 'page' : undefined}
                                sx={{
                                    ...estilos,
                                    '@media (hover: hover)': {
                                        '&:hover': {
                                            color: 'escalania.textoSobreOscuro',
                                            backgroundColor: 'escalania.fondoOscuro',
                                        },
                                    },
                                    '&:focus-visible': {
                                        outline: '2px solid',
                                        outlineColor: 'escalania.textoSobreClaro',
                                    },
                                }}
                            >
                                <ContenidoOpcion opcion={subitem} />
                            </Box>
                        );
                    })}
                </Box>
            </Popover>
        </>
    );
}

/** Una opción está activa cuando la página actual es la suya o una de sus subpáginas. */
export function esActiva(opcion: OpcionMenu, rutaActual: string): boolean {
    return rutaActual.startsWith(opcion.href);
}
