import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { colores } from '@/ui/tema/colores';
import { PORTADA_REELS } from './secciones/portada/portada.data';

/*
 * La imagen que aparece al compartir /reels en WhatsApp, LinkedIn o
 * Facebook. Fondo negro como la general, con la marca del producto, el
 * titular de la portada y el verde solo como acento.
 */

export const alt = `${PORTADA_REELS.producto}: ${PORTADA_REELS.titular}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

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
                }}
            >
                <img src={`data:image/svg+xml;base64,${logo}`} width={246} height={48} alt="" />

                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {/* La marca del producto: ícono de reproducir con borde verde. */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                        <div
                            style={{
                                width: 56,
                                height: 56,
                                borderRadius: 14,
                                border: `3px solid ${colores.acentoVerde}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <svg width="22" height="24" viewBox="0 0 22 24">
                                <path d="M2 2 L20 12 L2 22 Z" fill={colores.acentoVerde} />
                            </svg>
                        </div>
                        <div style={{ fontSize: 34, fontWeight: 700 }}>{PORTADA_REELS.producto}</div>
                    </div>
                    <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, marginTop: 32, maxWidth: 1000 }}>
                        {PORTADA_REELS.titular}
                    </div>
                    <div style={{ fontSize: 32, fontWeight: 400, marginTop: 28, color: 'rgba(255,255,255,0.72)' }}>
                        Reels todos los días en Instagram y TikTok, con tu voz.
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
