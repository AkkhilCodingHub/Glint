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

export async function GET() {
  try {
    const col = await getCollection();
    let items = await col.find({}).toArray();

    // Auto-seed if collection is empty
    if (items.length === 0) {
      const filePath = path.join(process.cwd(), 'public', 'music', 'background.mp3');
      if (fs.existsSync(filePath)) {
        const fileBuffer = fs.readFileSync(filePath);
        const base64Audio = `data:audio/mp3;base64,${fileBuffer.toString('base64')}`;
        
        await col.insertOne({ name: 'GLINT VIBES', src: base64Audio });
        items = await col.find({}).toArray();
      }
    }

    // Format output with string id and fallback for older 'audio' fields
    const formatted = items.map(item => {
      return { 
        id: String(item._id), 
        name: item.name || 'Untitled', 
        src: item.src || item.audio || ''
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
    const result = await col.insertOne({ name, src });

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
