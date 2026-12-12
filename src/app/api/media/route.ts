import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type'); // 'product', 'music', 'video', 'asset'
    const id = searchParams.get('id');
    const key = searchParams.get('key');

    if (!type) {
      return new NextResponse('Missing media type', { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();

    let mediaData = '';
    let defaultMime = 'image/jpeg';

    if (type === 'product' && id) {
      const col = db.collection('products');
      let query: Record<string, unknown> = {};
      try {
        query = { _id: new ObjectId(id) };
      } catch {
        query = { id: id };
      }
      let item = await col.findOne(query);
      if (!item) {
        item = await col.findOne({ id: id });
      }
      if (item && item.image) {
        mediaData = item.image;
      }
      defaultMime = 'image/jpeg';
    } else if (type === 'music' && id) {
      const col = db.collection('music');
      let query: Record<string, unknown> = {};
      try {
        query = { _id: new ObjectId(id) };
      } catch {
        query = { id: id };
      }
      let item = await col.findOne(query);
      if (!item) {
        item = await col.findOne({ id: id });
      }
      if (item) {
        mediaData = item.src || item.audio || '';
      }
      defaultMime = 'audio/mpeg';
    } else if (type === 'video') {
      if (id) {
        const col = db.collection('videos');
        let query: Record<string, unknown> = {};
        try {
          query = { _id: new ObjectId(id) };
        } catch {
          query = { id: id };
        }
        let item = await col.findOne(query);
        if (!item) {
          item = await col.findOne({ id: id });
        }
        if (item) {
          mediaData = item.src || item.url || '';
        }
      } else if (key) {
        const col = db.collection('assets');
        const record = await col.findOne({ name: 'theme_assets' });
        if (record && record.data && record.data[key]) {
          mediaData = record.data[key];
        }
      }
      defaultMime = 'video/mp4';
    } else if (type === 'asset' && key) {
      const col = db.collection('assets');
      const record = await col.findOne({ name: 'theme_assets' });
      if (record && record.data && record.data[key]) {
        mediaData = record.data[key];
      } else {
        const DEFAULT_THEME_FALLBACKS: Record<string, string> = {
          hero_image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1920&q=85',
          main_page_1: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
          main_page_2: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
          main_page_3: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=80',
          main_page_4: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
          main_page_5: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=80',
          bg_cuban: 'https://images.unsplash.com/photo-1600003014755-ba31aa59c4b6?auto=format&fit=crop&w=1920&q=85',
          bg_about: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=85',
        };
        if (DEFAULT_THEME_FALLBACKS[key]) {
          mediaData = DEFAULT_THEME_FALLBACKS[key];
        }
      }
      if (key.includes('png') || key === 'hero_image') {
        defaultMime = 'image/png';
      } else if (key.includes('video')) {
        defaultMime = 'video/mp4';
      } else if (key.includes('audio')) {
        defaultMime = 'audio/mpeg';
      }
    }

    if (!mediaData) {
      if (type === 'product' || type === 'asset') {
        const label = (key || id || 'GLINT').toUpperCase();
        const placeholderSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
          <defs>
            <radialGradient id="grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#1c1917" />
              <stop offset="100%" stop-color="#09090b" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grad)" />
          <circle cx="400" cy="400" r="220" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-dasharray="4 6" opacity="0.3" />
          <text x="50%" y="48%" fill="#f4f4f5" font-family="'Cinzel', serif, sans-serif" font-size="28" font-weight="600" letter-spacing="4" text-anchor="middle">GLINT LUXURY</text>
          <text x="50%" y="54%" fill="#a1a1aa" font-family="'Inter', sans-serif" font-size="14" letter-spacing="2" text-anchor="middle">${label}</text>
        </svg>`;
        const buffer = Buffer.from(placeholderSvg);
        return new NextResponse(new Uint8Array(buffer), {
          headers: {
            'Content-Type': 'image/svg+xml',
            'Content-Length': String(buffer.length),
            'Cache-Control': 'public, max-age=86400',
          },
        });
      }
      return new NextResponse('Media item not found', { status: 404 });
    }

    if (mediaData.startsWith('http://') || mediaData.startsWith('https://')) {
      try {
        const fetched = await fetch(mediaData);
        if (fetched.ok) {
          const contentType = fetched.headers.get('content-type') || defaultMime;
          const arrayBuffer = await fetched.arrayBuffer();
          return new NextResponse(new Uint8Array(arrayBuffer), {
            status: 200,
            headers: {
              'Content-Type': contentType,
              'Cache-Control': 'public, max-age=31536000, immutable',
              'Access-Control-Allow-Origin': '*',
            },
          });
        }
      } catch (fetchErr) {
        console.error('Failed to proxy remote media URL:', fetchErr);
      }
      return NextResponse.redirect(mediaData, 302);
    }

    let mimeType = defaultMime;
    let buffer: Buffer | null = null;

    if (mediaData.startsWith('/')) {
      const localFilePath = path.join(process.cwd(), 'public', mediaData);
      if (fs.existsSync(localFilePath)) {
        buffer = fs.readFileSync(localFilePath);
        const ext = path.extname(localFilePath).toLowerCase();
        if (ext === '.png') mimeType = 'image/png';
        else if (ext === '.jpg' || ext === '.jpeg') mimeType = 'image/jpeg';
        else if (ext === '.mp3') mimeType = 'audio/mpeg';
        else if (ext === '.mp4') mimeType = 'video/mp4';
        else if (ext === '.svg') mimeType = 'image/svg+xml';
      }
    }

    if (!buffer) {
      const dataUriMatch = mediaData.match(/^data:([a-zA-Z0-9/+-]+);base64,(.+)$/);
      if (dataUriMatch && dataUriMatch.length === 3) {
        mimeType = dataUriMatch[1];
        buffer = Buffer.from(dataUriMatch[2], 'base64');
      } else {
        buffer = Buffer.from(mediaData, 'base64');
      }
    }

    const rangeHeader = request.headers.get('range');
    const totalSize = buffer.length;

    if (rangeHeader && (type === 'video' || type === 'music')) {
      const parts = rangeHeader.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : totalSize - 1;

      if (start >= totalSize || end >= totalSize) {
        return new NextResponse('Requested range not satisfiable', {
          status: 416,
          headers: {
            'Content-Range': `bytes */${totalSize}`,
          },
        });
      }

      const chunk = buffer.subarray(start, end + 1);

      return new NextResponse(new Uint8Array(chunk), {
        status: 206,
        headers: {
          'Content-Range': `bytes ${start}-${end}/${totalSize}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': String(chunk.length),
          'Content-Type': mimeType,
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type': mimeType,
        'Content-Length': String(totalSize),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Media streaming error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
