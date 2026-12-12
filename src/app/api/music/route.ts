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
    const { name, src } = await request.json();
    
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
