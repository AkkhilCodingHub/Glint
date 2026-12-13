import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { Product, products as initialProducts } from '@/data/products';
import fs from 'fs';
import path from 'path';

async function getCollection() {
  const client = await clientPromise;
  const db = client.db();
  return db.collection('products');
}

function resolveImage(img: string): string {
  if (img.startsWith('data:') || img.startsWith('http')) return img;
  if (img.startsWith('/')) {
    const diskPath = path.join(process.cwd(), 'public', img);
    if (fs.existsSync(diskPath)) {
      const ext = path.extname(diskPath).toLowerCase();
      const mime = ext === '.png' ? 'image/png' : 'image/jpeg';
      const b64 = fs.readFileSync(diskPath).toString('base64');
      return `data:${mime};base64,${b64}`;
    }
  }
  return img;
}

export async function GET() {
  try {
    const col = await getCollection();
    let items = await col.find({}).toArray();

    if (items.length === 0) {
      const seeded = initialProducts.map(p => ({
        name: p.name,
        price: p.price,
        image: resolveImage(p.image),
        category: p.category,
        description: p.description,
        isEarlyAccess: p.isEarlyAccess || false,
        details: p.details || []
      }));
      await col.insertMany(seeded);
      items = await col.find({}).toArray();
    }

    const formatted = items.map(item => {
      const { _id, ...rest } = item;
      const isDataUri = typeof rest.image === 'string' && rest.image.startsWith('data:');
      return { 
        id: String(_id), 
        ...rest,
        image: isDataUri ? `/api/media?type=product&id=${_id}` : rest.image,
      } as Product;
    });

    return NextResponse.json(formatted, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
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
    const { id, category, price, name, description } = await request.json();
    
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

    const updateFields: Record<string, unknown> = {};
    if (category !== undefined) updateFields.category = category;
    if (price !== undefined) updateFields.price = Number(price);
    if (name !== undefined) updateFields.name = name;
    if (description !== undefined) updateFields.description = description;

    await col.updateOne(query, { $set: updateFields });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Database PATCH Error:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}
