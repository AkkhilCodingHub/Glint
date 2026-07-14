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

export async function POST() {
  try {
    const col = await getCollection();
    
    // Clear all existing products
    await col.deleteMany({});

    // Seed catalog with base64 converted images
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
        console.error('Error encoding product image during reset:', err);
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

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Database Reset Catalog Error:', error);
    return NextResponse.json({ error: 'Failed to reset catalog' }, { status: 500 });
  }
}
