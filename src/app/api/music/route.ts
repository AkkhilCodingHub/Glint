import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

async function getCollection() {
  const client = await clientPromise;
  const db = client.db();
  return db.collection('music');
}

export async function GET() {
  try {
    const col = await getCollection();
    const items = await col.find({}).toArray();

    const formatted = items.map(item => {
      return { 
        id: String(item._id), 
        name: item.name || 'Untitled', 
        src: `/api/media?type=music&id=${item._id}`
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
