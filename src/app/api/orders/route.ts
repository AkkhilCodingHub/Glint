import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();
    const orders = await db.collection('orders').find({}).sort({ _id: -1 }).toArray();
    
    const formatted = orders.map(o => ({
      id: o.orderId || String(o._id),
      customer: o.customerName || 'Anonymous',
      address: o.address || 'N/A',
      date: o.date || new Date().toLocaleDateString(),
      method: o.method || 'Razorpay',
      total: o.total || 'Rs. 0',
      status: o.status || 'PAID',
    }));
    
    return NextResponse.json(formatted);
  } catch (error) {
    console.error('Failed to get orders:', error);
    return NextResponse.json({ error: 'Failed to load orders' }, { status: 500 });
  }
}
