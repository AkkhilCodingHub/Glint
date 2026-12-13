import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import fs from 'fs';
import path from 'path';

async function getCollection() {
  const client = await clientPromise;
  const db = client.db();
  return db.collection('assets');
}

const DEFAULT_THEME_ASSET_KEYS = [
  'hero_image',
  'main_page_1',
  'main_page_2',
  'main_page_3',
  'main_page_4',
  'main_page_5',
  'bg_cuban',
  'bg_about',
];

function encodeLocalAsset(relativePath: string): string {
  try {
    const diskPath = path.join(process.cwd(), 'public', relativePath);
    if (fs.existsSync(diskPath)) {
      const ext = path.extname(diskPath).toLowerCase();
      const mime = ext === '.png' ? 'image/png' : 'image/jpeg';
      const b64 = fs.readFileSync(diskPath).toString('base64');
      return `data:${mime};base64,${b64}`;
    }
  } catch (err) {
    console.error('Failed to encode asset:', relativePath, err);
  }
  return `/${relativePath}`;
}

export async function GET() {
  try {
    const col = await getCollection();
    let record = await col.findOne({ name: 'theme_assets' });

    if (!record || !record.data || Object.keys(record.data).length === 0) {
      const defaultAssets: Record<string, string> = {
        hero_image: encodeLocalAsset('catalog/sunny_ultra_widescreen.png'),
        main_page_1: encodeLocalAsset('catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM.jpeg'),
        main_page_2: encodeLocalAsset('catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM (1).jpeg'),
        main_page_3: encodeLocalAsset('catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM (2).jpeg'),
        main_page_4: encodeLocalAsset('catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.09 PM.jpeg'),
        main_page_5: encodeLocalAsset('catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.11 PM.jpeg'),
        bg_cuban: encodeLocalAsset('catalog/WhatsApp Image 2026-04-29 at 10.46.50 PM (1).jpeg'),
        bg_about: encodeLocalAsset('catalog/WhatsApp Image 2026-04-29 at 10.47.05 PM.jpeg'),
      };

      await col.updateOne(
        { name: 'theme_assets' },
        { $set: { name: 'theme_assets', data: defaultAssets, updatedAt: new Date().toISOString() } },
        { upsert: true }
      );

      record = await col.findOne({ name: 'theme_assets' });
    }

    const mappedAssets: Record<string, string> = {};
    for (const key of DEFAULT_THEME_ASSET_KEYS) {
      mappedAssets[key] = `/api/media?type=asset&key=${key}`;
    }
    if (record && record.data) {
      for (const key of Object.keys(record.data)) {
        mappedAssets[key] = `/api/media?type=asset&key=${key}`;
      }
    }

    return NextResponse.json(mappedAssets, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    console.error('Database GET Assets Error:', error);
    return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { key, data } = await request.json();
    if (!key || !data) {
      return NextResponse.json({ error: 'Missing asset key or data' }, { status: 400 });
    }

    const col = await getCollection();
    await col.updateOne(
      { name: 'theme_assets' },
      { $set: { [`data.${key}`]: data } },
      { upsert: true }
    );

    return NextResponse.json({ success: true, url: `/api/media?type=asset&key=${key}` });
  } catch (error) {
    console.error('Database POST Asset Error:', error);
    return NextResponse.json({ error: 'Failed to update theme asset' }, { status: 500 });
  }
}
