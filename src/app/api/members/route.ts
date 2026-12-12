import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

async function getCollection() {
  const client = await clientPromise;
  const db = client.db();
  return db.collection('members');
}

export async function GET() {
  try {
    const col = await getCollection();
    const members = await col.find({}).sort({ joinedAt: -1 }).toArray();

    const formatted = members.map(m => ({
      id: String(m._id),
      email: m.email,
      phone: m.phone || 'N/A',
      joinedAt: m.joinedAt || new Date().toISOString(),
      auraPoints: m.auraPoints || 1000,
      status: m.status || 'ACTIVE'
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error('Database GET Members Error:', error);
    return NextResponse.json({ error: 'Failed to load members' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { email, phone, auraPoints = 1000 } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Missing email' }, { status: 400 });
    }

    const col = await getCollection();
    const existing = await col.findOne({ email });

    if (existing) {
      return NextResponse.json({
        success: true,
        message: 'Member already exists',
        member: {
          id: String(existing._id),
          email: existing.email,
          phone: existing.phone,
          joinedAt: existing.joinedAt,
          auraPoints: existing.auraPoints || auraPoints
        }
      });
    }

    const memberDoc = {
      email,
      phone: phone || 'N/A',
      joinedAt: new Date().toISOString(),
      auraPoints,
      status: 'ACTIVE'
    };

    const result = await col.insertOne(memberDoc);

    return NextResponse.json({
      success: true,
      message: 'Joined Members Club successfully',
      member: {
        id: String(result.insertedId),
        ...memberDoc
      }
    });
  } catch (error) {
    console.error('Database POST Member Error:', error);
    return NextResponse.json({ error: 'Failed to join members club' }, { status: 500 });
  }
}
