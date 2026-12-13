import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import fs from 'fs';
import path from 'path';

async function getCollection() {
  const client = await clientPromise;
  const db = client.db();
  return db.collection('music');
}

function encodeLocalAudio(relativePath: string): string {
  try {
    const diskPath = path.join(process.cwd(), 'public', relativePath);
    if (fs.existsSync(diskPath)) {
      const b64 = fs.readFileSync(diskPath).toString('base64');
      return `data:audio/mpeg;base64,${b64}`;
    }
  } catch (err) {
    console.error('Failed to encode audio:', relativePath, err);
  }
  return `/${relativePath}`;
}

function getDefaultTracks() {
  return [
    {
      name: 'GLINT VIBES - Official Theme',
      src: encodeLocalAudio('music/background.mp3'),
      createdAt: new Date().toISOString(),
    },
  ];
}

export async function GET() {
  try {
    const col = await getCollection();
    let items = await col.find({}).toArray();

    if (items.length === 0) {
      await col.insertMany(getDefaultTracks());
      items = await col.find({}).toArray();
    }

    const formatted = items.map(item => {
      const isExternal = typeof item.src === 'string' && item.src.startsWith('http');
      return { 
        id: String(item._id), 
        name: item.name || 'Untitled', 
        src: isExternal ? item.src : `/api/media?type=music&id=${item._id}`
      };
    });

    return NextResponse.json(formatted);
  } catch (error) {
    console.error('Database GET Music Error:', error);
    return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body?.action === 'chunk') {
      const { uploadId, index, total, name, chunk } = body as {
        uploadId?: string;
        index?: number;
        total?: number;
        name?: string;
        chunk?: string;
      };

      if (!uploadId || typeof index !== 'number' || typeof total !== 'number' || !name || typeof chunk !== 'string') {
        return NextResponse.json({ error: 'Invalid chunk payload' }, { status: 400 });
      }

      const client = await clientPromise;
      const db = client.db();
      const chunksCol = db.collection('music_upload_chunks');

      await chunksCol.updateOne(
        { uploadId, index },
        { $set: { uploadId, index, chunk, createdAt: new Date().toISOString() } },
        { upsert: true }
      );

      const receivedCount = await chunksCol.countDocuments({ uploadId });
      if (receivedCount < total) {
        return NextResponse.json({ success: true, assembled: false, receivedCount, total });
      }

      const parts = await chunksCol.find({ uploadId }).sort({ index: 1 }).toArray();
      const fullSrc = parts.map(p => String(p.chunk || '')).join('');
      await chunksCol.deleteMany({ uploadId });

      const col = db.collection('music');
      const result = await col.insertOne({ name, src: fullSrc, createdAt: new Date().toISOString() });
      return NextResponse.json({ success: true, assembled: true, id: String(result.insertedId) });
    }

    const { name, src } = body;

    if (!name || !src) {
      return NextResponse.json({ error: 'Missing name or track source' }, { status: 400 });
    }

    const col = await getCollection();
    const result = await col.insertOne({ name, src, createdAt: new Date().toISOString() });

    return NextResponse.json({ success: true, id: String(result.insertedId) });
  } catch (error) {
    console.error('Database POST Music Error:', error);
    return NextResponse.json({ error: 'Failed to add music track' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing track ID' }, { status: 400 });
    }

    const col = await getCollection();
    let query: Record<string, unknown> = {};
    
    try {
      query = { _id: new ObjectId(id) };
    } catch {
      query = { id: id };
    }

    await col.deleteOne(query);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Database DELETE Music Error:', error);
    return NextResponse.json({ error: 'Failed to delete music track' }, { status: 500 });
  }
}
