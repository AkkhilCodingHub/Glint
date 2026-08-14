import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import fs from 'fs';
import path from 'path';

async function getCollection() {
  const client = await clientPromise;
  const db = client.db();
  return db.collection('assets');
}

export async function GET() {
  try {
    const col = await getCollection();
    let record = await col.findOne({ name: 'theme_assets' });

    if (!record || !record.data || Object.keys(record.data).length === 0) {
      const assetsMap: Record<string, string> = {
        hero_image: '/catalog/sunny_ultra_widescreen.png',
        main_page_1: '/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM.jpeg',
        main_page_2: '/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM (1).jpeg',
        main_page_3: '/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM (2).jpeg',
        main_page_4: '/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.09 PM.jpeg',
        main_page_5: '/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.11 PM.jpeg',
        bg_cuban: '/catalog/WhatsApp Image 2026-04-29 at 10.46.50 PM (1).jpeg',
        bg_about: '/catalog/WhatsApp Image 2026-04-29 at 10.47.05 PM.jpeg',
      };

      const base64Assets: Record<string, string> = {};

      for (const [key, relativePath] of Object.entries(assetsMap)) {
        try {
          const filePath = path.join(process.cwd(), 'public', relativePath);
          if (fs.existsSync(filePath)) {
            const fileBuffer = fs.readFileSync(filePath);
            const ext = path.extname(relativePath).toLowerCase();
            const mimeType = ext === '.png' ? 'image/png' : 'image/jpeg';
            base64Assets[key] = `data:${mimeType};base64,${fileBuffer.toString('base64')}`;
          } else {
            const svgPlaceholder = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="100%" height="100%" fill="#09090b"/><text x="50%" y="50%" fill="#a1a1aa" font-family="sans-serif" font-size="24" text-anchor="middle">GLINT - ${key}</text></svg>`;
            base64Assets[key] = `data:image/svg+xml;base64,${Buffer.from(svgPlaceholder).toString('base64')}`;
          }
        } catch (err) {
          console.error(`Failed to encode theme asset ${key}:`, err);
        }
      }

      await col.updateOne({ name: 'theme_assets' }, { $set: { data: base64Assets } }, { upsert: true });
      record = await col.findOne({ name: 'theme_assets' });
    }

    if (record) {
      const mappedAssets: Record<string, string> = {};
      for (const key of Object.keys(record.data)) {
        mappedAssets[key] = `/api/media?type=asset&key=${key}`;
      }
      return NextResponse.json(mappedAssets);
    } else {
      return NextResponse.json({ error: 'Theme assets not found' }, { status: 404 });
    }
  } catch (error) {
    console.error('Database GET Assets Error:', error);
    return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
  }
}
