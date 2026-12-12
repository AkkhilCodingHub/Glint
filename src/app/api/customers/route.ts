import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();
    const customers = await db.collection('customers').find({}).toArray();
    
    const formatted = customers.map(c => ({
      id: String(c._id),
      name: c.name || 'Anonymous',
      email: c.email || 'N/A',
      orders: c.orders || 0,
      spent: c.spent || 'Rs. 0',
    }));
    
    return NextResponse.json(formatted);
  } catch (error) {
    console.error('Failed to get customers:', error);
    return NextResponse.json({ error: 'Failed to load customers' }, { status: 500 });
  }
}
