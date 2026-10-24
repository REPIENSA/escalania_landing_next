import { Box, Button, Container, Grid, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { paletaMarca } from '@/ui/theme/colores';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RouteIcon from '@mui/icons-material/Route';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';


export default function Header() {
    return (
        <Box sx={{px:{ xs: 1, md:4, lg: 12}, py:{ xs: 4, md:8, lg: 12}, backgroundColor: paletaMarca.fondo1}}>

            <Container maxWidth="xl" sx={{ position: 'relative' }}>
                <Grid container spacing={{ xs: 2, md:6, lg: 6}} sx={{ alignItems: "center" }}>
                    <Grid size={{ xs: 12}}>
                        <Box sx={{color:"#fff"}}>

                            <Stack direction="row" spacing={2} color="white" sx={{ mb: 4 }}>
                                <Chip
                                    icon={<RouteIcon />}
                                    label={
                                        <Typography variant="h5" component="span" color="inherit">
                                            ¿Cómo trabajamos?
                                        </Typography>
                                    }
                                    variant="outlined"
                                    sx={{
                                        color: '#fff',
                                        borderRadius: 999,
                                        padding: '2rem 1rem',
                                        borderColor: '#fff',
                                        '& .MuiChip-icon': {color: '#fff', fontSize: '2rem', mr:0.5},
                                    }}
                                />
                            </Stack>

                            <Box sx={{ mb: 1 }}>
                                <Typography variant="h1">
                                    Tú dices sí.
                                </Typography>
                            </Box>

                            <Box sx={{ mb: 1 }}>
                                <Typography variant="h2">
                                    Nosotros hacemos el resto.
                                </Typography>
                            </Box>

                            <Box sx={{ mb: 5 }}>
                                <Typography variant="h4" component="h4">Así es el camino desde la primera conversación hasta que tu agente atiende a tus clientes. Claro, simple y con tu ejecutivo a tu lado en cada paso.</Typography>
                            </Box>

                            <Button href="#contacto" endIcon={<ArrowForwardIcon />} sx={{ mb: 2 }}>
                                Hablar con un especialista
                            </Button>

                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
