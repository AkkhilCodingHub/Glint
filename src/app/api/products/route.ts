import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { Product } from '@/data/products';

async function getCollection() {
  const client = await clientPromise;
  const db = client.db();
  return db.collection('products');
}

export async function GET() {
  try {
    const col = await getCollection();
    const items = await col.find({}).toArray();

    const formatted = items.map(item => {
      const { _id, ...rest } = item;
      return { 
        id: String(_id), 
        ...rest, 
        image: `/api/media?type=product&id=${_id}` 
      } as Product;
    });

    return NextResponse.json(formatted);
  } catch (error) {
    console.error('Database GET Error:', error);
    return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const product = await request.json();
    const col = await getCollection();
    
    const result = await col.insertOne(product);
    
    return NextResponse.json({ 
      success: true, 
      id: String(result.insertedId) 
    });
  } catch (error) {
    console.error('Database POST Error:', error);
    return NextResponse.json({ error: 'Failed to add product' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing product ID' }, { status: 400 });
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
    console.error('Database DELETE Error:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, category } = await request.json();
    
    if (!id || !category) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    const col = await getCollection();
    let query: Record<string, unknown> = {};
    
    try {
      query = { _id: new ObjectId(id) };
    } catch {
      query = { id: id };
    }

    await col.updateOne(query, { $set: { category } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Database PATCH Error:', error);
    return NextResponse.json({ error: 'Failed to update product category' }, { status: 500 });
  }
}
