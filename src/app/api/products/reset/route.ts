import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { products as initialProducts } from '@/data/products';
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

export async function POST() {
  try {
    const col = await getCollection();
    
    // Clear all existing products
    await col.deleteMany({});

    // Seed initial products directly to MongoDB with real image data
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

    return NextResponse.json({ success: true, count: seeded.length });
  } catch (error) {
    console.error('Database Reset Catalog Error:', error);
    return NextResponse.json({ error: 'Failed to reset catalog' }, { status: 500 });
  }
}
