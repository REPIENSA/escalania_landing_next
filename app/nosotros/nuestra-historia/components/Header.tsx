import { Box, Button, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { paletaMarca } from '@/ui/theme/colores';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import StairsOutlinedIcon from '@mui/icons-material/StairsOutlined';

export default function Header() {
    return (
        <Box sx={{px:{ xs: 1, md:4, lg: 12}, py:{ xs: 4, md:8, lg: 12}, backgroundColor: paletaMarca.fondo1}}>

            <Container maxWidth="xl" sx={{ position: 'relative' }}>
                <Grid container spacing={{ xs: 2, md:6, lg: 6}} sx={{ alignItems: "center" }}>
                    <Grid size={{ xs: 12}}>
                        <Box sx={{color:"#fff"}}>

                            <Stack direction="row" spacing={2} color="white" sx={{ mb: 4 }}>
                                <Chip
                                    icon={<StairsOutlinedIcon />}
                                    label={
                                        <Typography variant="h5" component="span" color="inherit">
                                            Nuestra Historia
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

                            <Box sx={{ mb: 3 }}>
                                <Typography variant="h1">
                                    Más de 15 años{' '}
                                    <Box component="span" sx={{ color: paletaMarca.secundario }}>
                                        construyendo
                                    </Box>{' '}
                                    software.
                                </Typography>
                            </Box>

                            <Box sx={{ mb: 3 }}>
                                <Typography variant="h2">
                                    Hoy diseñamos y entrenamos Inteligencia Artificial que conoce tu{' '}
                                    <Box component="span" sx={{ color: paletaMarca.secundario }}>
                                        negocio
                                    </Box>{' '}
                                </Typography>
                            </Box>

                            <Box sx={{ mb: 3 }}>
                                <Typography variant="h4" component="h4">Desarrollamos software a la medida para negocios que quieren crecer. Y ahora también agentes de IA que atienden a tus clientes, responden al instante y agendan por ti, con la misma ingeniería de siempre.</Typography>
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
