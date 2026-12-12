import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

async function getCollection() {
  const client = await clientPromise;
  const db = client.db();
  return db.collection('videos');
}

const DEFAULT_VIDEOS = [
  {
    title: 'GLINT: THE CINEMATIC VISION 1.0',
    description: 'An immersive cinematic journey through the craftsmanship, elegance, and culture behind the Glint brand.',
    category: 'movie',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: '/api/media?type=asset&key=hero_image',
    duration: '0:15',
    createdAt: new Date().toISOString()
  },
  {
    title: 'AURA COLLECTION REVEAL',
    description: 'Exclusive look at our signature solid silver pieces crafted for elite members.',
    category: 'promo',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    thumbnail: '/api/media?type=asset&key=bg_cuban',
    duration: '0:15',
    createdAt: new Date().toISOString()
  }
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    const col = await getCollection();
    const query: Record<string, unknown> = {};
    if (category) {
      query.category = category;
    }

    let items = await col.find(query).toArray();

    if (items.length === 0 && (!category || category === 'movie')) {
      await col.insertMany(DEFAULT_VIDEOS);
      items = await col.find(query).toArray();
    }

    const formatted = items.map(item => {
      const isExternal = typeof item.src === 'string' && item.src.startsWith('http');
      return {
        id: String(item._id),
        title: item.title || 'Untitled Video',
        description: item.description || '',
        category: item.category || 'general',
        thumbnail: item.thumbnail || '/api/media?type=asset&key=hero_image',
        duration: item.duration || '0:30',
        src: isExternal ? item.src : `/api/media?type=video&id=${item._id}`,
        createdAt: item.createdAt || new Date().toISOString()
      };
    });

    return NextResponse.json(formatted);
  } catch (error) {
    console.error('Database GET Videos Error:', error);
    return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, src, description = '', category = 'movie', thumbnail = '' } = body;

    if (!title || !src) {
      return NextResponse.json({ error: 'Missing title or video source' }, { status: 400 });
    }

    const col = await getCollection();
    const result = await col.insertOne({
      title,
      src,
      description,
      category,
      thumbnail,
      createdAt: new Date().toISOString()
    });

    return NextResponse.json({ success: true, id: String(result.insertedId) });
  } catch (error) {
    console.error('Database POST Video Error:', error);
    return NextResponse.json({ error: 'Failed to add video track' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing video ID' }, { status: 400 });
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
    console.error('Database DELETE Video Error:', error);
    return NextResponse.json({ error: 'Failed to delete video' }, { status: 500 });
  }
}
