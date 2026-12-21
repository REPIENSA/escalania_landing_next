import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { colores } from '@/ui/tema/colores';

/*
 * La imagen que aparece al compartir el sitio en WhatsApp, LinkedIn o
 * Facebook. Repite la portada: fondo negro, el titular en dos líneas y la
 * línea de vida con su pulso verde. Las páginas sin imagen propia usan esta.
 */

export const alt = 'Escalania: agentes en la operación, tú en la visión';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Trazo de electrocardiograma a lo ancho, con tres latidos. */
const LINEA = 'M0,40 L430,40 L440,48 L452,4 L464,60 L476,40 L700,40 L710,48 L722,4 L734,60 L746,40 L960,40 L970,48 L982,4 L994,60 L1006,40 L1200,40';

export default async function Image() {
    const raiz = process.cwd();
    const [negrita, regular, logo] = await Promise.all([
        readFile(join(raiz, 'assets/fuentes/Geist-Bold.ttf')),
        readFile(join(raiz, 'assets/fuentes/Geist-Regular.ttf')),
        readFile(join(raiz, 'public/imagenes/logotipo-escalania.svg'), 'base64'),
    ]);

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '72px 80px',
                    backgroundColor: colores.fondoOscuro,
                    color: colores.textoSobreOscuro,
                    fontFamily: 'Geist',
                    position: 'relative',
                }}
            >
                <img src={`data:image/svg+xml;base64,${logo}`} width={246} height={48} alt="" />

                <svg
                    width="1200"
                    height="64"
                    viewBox="0 0 1200 64"
                    style={{ position: 'absolute', left: 0, top: 190 }}
                >
                    <path d={LINEA} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M690,40 L700,40 L710,48 L722,4 L734,60 L746,40 L770,40" fill="none" stroke={colores.acentoVerde} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.05 }}>Agentes en la operación,</div>
                    <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.05 }}>Tú en la visión.</div>
                    <div style={{ fontSize: 32, fontWeight: 400, marginTop: 28, color: 'rgba(255,255,255,0.72)' }}>
                        Oficinas virtuales de agentes de IA para tu negocio
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
            fonts: [
                { name: 'Geist', data: negrita, weight: 700, style: 'normal' },
                { name: 'Geist', data: regular, weight: 400, style: 'normal' },
            ],
        },
    );
}
