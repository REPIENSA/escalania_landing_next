import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { colores } from '@/ui/tema/colores';

/*
 * La imagen que aparece al compartir una página en WhatsApp, LinkedIn o
 * Facebook, con la forma de la de Fábrica de Reels: fondo negro, el logo, la
 * marca del producto (si la hay), el titular de la portada y una línea. El
 * color de la página va solo como acento, en un punto junto a la marca.
 */

export const TAMANO_IMAGEN_COMPARTIR = { width: 1200, height: 630 };

interface PropsImagenCompartir {
    /** Nombre del producto, junto a un punto de color. Sin él, solo el titular. */
    producto?: string;
    titular: string;
    linea: string;
    acento: 'verde' | 'rosa';
}

export async function crearImagenParaCompartir({ producto, titular, linea, acento }: PropsImagenCompartir) {
    const raiz = process.cwd();
    const [negrita, regular, logo] = await Promise.all([
        readFile(join(raiz, 'assets/fuentes/Geist-Bold.ttf')),
        readFile(join(raiz, 'assets/fuentes/Geist-Regular.ttf')),
        readFile(join(raiz, 'public/imagenes/logotipo-escalania.svg'), 'base64'),
    ]);
    const color = acento === 'verde' ? colores.acentoVerde : colores.acentoRosa;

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
                    {producto && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
                            <div style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: color, display: 'flex' }} />
                            <div style={{ fontSize: 34, fontWeight: 700 }}>{producto}</div>
                        </div>
                    )}
                    <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, maxWidth: 1000 }}>{titular}</div>
                    <div style={{ fontSize: 32, fontWeight: 400, marginTop: 28, color: 'rgba(255,255,255,0.72)' }}>{linea}</div>
                </div>
            </div>
        ),
        {
            ...TAMANO_IMAGEN_COMPARTIR,
            fonts: [
                { name: 'Geist', data: negrita, weight: 700, style: 'normal' },
                { name: 'Geist', data: regular, weight: 400, style: 'normal' },
            ],
        },
    );
}
