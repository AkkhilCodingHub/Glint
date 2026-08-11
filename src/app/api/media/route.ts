import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type'); // 'product', 'music', 'asset'
    const id = searchParams.get('id');
    const key = searchParams.get('key');

    if (!type) {
      return new NextResponse('Missing type', { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();

    let base64String = '';
    let mimeType = 'image/jpeg';

    if (type === 'product' && id) {
      const col = db.collection('products');
      let query: Record<string, unknown> = {};
      try {
        query = { _id: new ObjectId(id) };
      } catch {
        query = { id: id };
      }
      const item = await col.findOne(query);
      if (item && item.image) {
        base64String = item.image;
      }
    } else if (type === 'music' && id) {
      const col = db.collection('music');
      let query: Record<string, unknown> = {};
      try {
        query = { _id: new ObjectId(id) };
      } catch {
        query = { id: id };
      }
      const item = await col.findOne(query);
      if (item) {
        base64String = item.src || item.audio || '';
      }
      mimeType = 'audio/mpeg';
    } else if (type === 'asset' && key) {
      const col = db.collection('assets');
      const record = await col.findOne({ name: 'theme_assets' });
      if (record && record.data && record.data[key]) {
        base64String = record.data[key];
      }
      if (key === 'hero_image') {
        mimeType = 'image/png';
      }
    }

    if (!base64String) {
      return new NextResponse('Not found', { status: 404 });
    }

    if (base64String.startsWith('http')) {
      return NextResponse.redirect(base64String);
    }

    const matches = base64String.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
    let buffer: Buffer;
    if (matches && matches.length === 3) {
      mimeType = matches[1];
      buffer = Buffer.from(matches[2], 'base64');
    } else {
      buffer = Buffer.from(base64String, 'base64');
    }

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': mimeType,
        'Content-Length': String(buffer.length),
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Media stream error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
