import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { products as initialProducts } from '@/data/products';
import fs from 'fs';
import path from 'path';

async function getCollection() {
  const client = await clientPromise;
  const db = client.db();
  return db.collection('products');
}

export async function GET() {
  try {
    const col = await getCollection();
    let items = await col.find({}).toArray();

    // Seed database if empty
    if (items.length === 0) {
      const seeded = initialProducts.map(p => {
        let base64Image = p.image;
        try {
          if (p.image.startsWith('/')) {
            const filePath = path.join(process.cwd(), 'public', p.image);
            if (fs.existsSync(filePath)) {
              const fileBuffer = fs.readFileSync(filePath);
              const ext = path.extname(p.image).toLowerCase();
              const mimeType = ext === '.png' ? 'image/png' : ext === '.gif' ? 'image/gif' : 'image/jpeg';
              base64Image = `data:${mimeType};base64,${fileBuffer.toString('base64')}`;
            }
          }
        } catch (err) {
          console.error('Error encoding initial product image:', err);
        }
        return {
          name: p.name,
          price: p.price,
          image: base64Image,
          category: p.category,
          description: p.description,
          details: p.details
        };
      });
      await col.insertMany(seeded);
      items = await col.find({}).toArray();
    } else {
      // Auto-migrate any existing database records to Base64
      let updatedAny = false;
      for (const item of items) {
        if (typeof item.image === 'string' && item.image.startsWith('/') && !item.image.startsWith('data:')) {
          try {
            const filePath = path.join(process.cwd(), 'public', item.image);
            if (fs.existsSync(filePath)) {
              const fileBuffer = fs.readFileSync(filePath);
              const ext = path.extname(item.image).toLowerCase();
              const mimeType = ext === '.png' ? 'image/png' : ext === '.gif' ? 'image/gif' : 'image/jpeg';
              const base64Image = `data:${mimeType};base64,${fileBuffer.toString('base64')}`;
              
              await col.updateOne({ _id: item._id }, { $set: { image: base64Image } });
              item.image = base64Image;
              updatedAny = true;
            }
          } catch (err) {
            console.error('Error migrating product image to base64:', err);
          }
        }
      }
      if (updatedAny) {
        items = await col.find({}).toArray();
      }
    }

    // Map DB items to React expected interface (id instead of _id)
    const formatted = items.map(item => {
      const { _id, ...rest } = item;
      return { id: String(_id), ...rest };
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
