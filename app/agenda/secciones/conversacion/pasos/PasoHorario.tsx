import { Box, Button, Typography } from '@mui/material';
import { FRANJAS, partesDelDia } from '@/domain/agenda/services/calendario';
import { colorSecundario } from '@/ui/componentes/Seccion';
import type { Acento } from '@/ui/componentes/servicio/acento';
import { TEXTOS } from '../conversacion.data';
import { fraseHorario, loQueFaltaElegir } from '../frases';
import { Opcion } from '../Opcion';

interface PropsPasoHorario {
    diasDisponibles: string[];
    dias: string[];
    franjas: number[];
    acento: Acento;
    onAlternarDia: (dia: string) => void;
    onAlternarFranja: (franja: number) => void;
    onContinuar: () => void;
}

/** Dos días y dos horas tentativas. Al final se le dice qué le falta o, al completar, lo que eligió. */
export function PasoHorario({ diasDisponibles, dias, franjas, acento, onAlternarDia, onAlternarFranja, onContinuar }: PropsPasoHorario) {
    const falta = loQueFaltaElegir(dias, franjas);

    return (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: { xs: 5, md: 7 } }}>
            <Box role="group" aria-label={TEXTOS.horario.dias}>
                <Typography variant="h5" component="p" sx={{ mb: 3 }}>
                    {TEXTOS.horario.dias}
                </Typography>
                <Box sx={{ display: 'grid', gap: { xs: 1.25, md: 2 }, gridTemplateColumns: { xs: 'repeat(3, minmax(0, 1fr))', sm: 'repeat(5, minmax(0, 1fr))' } }}>
                    {diasDisponibles.map((dia) => {
                        const { diaSemana, numero, mes } = partesDelDia(dia);
                        return (
                            <Opcion key={dia} forma="hoja" acento={acento} elegida={dias.includes(dia)} onClick={() => onAlternarDia(dia)}>
                                <span>{diaSemana}</span>
                                <Typography variant="h3" component="span">
                                    {numero}
                                </Typography>
                                <span>{mes.slice(0, 3)}</span>
                            </Opcion>
                        );
                    })}
                </Box>
            </Box>

            <Box role="group" aria-label={TEXTOS.horario.horas}>
                <Typography variant="h5" component="p">
                    {TEXTOS.horario.horas}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1, mb: 3, color: colorSecundario('claro') }}>
                    {TEXTOS.horario.zona}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 1.25, md: 1.5 } }}>
                    {FRANJAS.map(({ inicio, etiqueta }) => (
                        <Opcion
                            key={inicio}
                            forma="linea"
                            acento={acento}
                            elegida={franjas.includes(inicio)}
                            onClick={() => onAlternarFranja(inicio)}
                        >
                            {etiqueta}
                        </Opcion>
                    ))}
                </Box>
            </Box>

            <Box>
                <Typography variant="h5" component="p">
                    {TEXTOS.horario.resumen}
                </Typography>
                <Typography aria-live="polite" sx={{ mt: 1.5 }}>
                    {falta || fraseHorario(dias, franjas)}
                </Typography>
            </Box>

            <Button size="large" disabled={Boolean(falta)} onClick={onContinuar} sx={{ justifySelf: { sm: 'start' } }}>
                {TEXTOS.horario.boton}
            </Button>
        </Box>
    );
}
