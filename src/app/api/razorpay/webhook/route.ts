import { NextResponse } from 'next/server';
import crypto from 'crypto';
import clientPromise from '@/lib/mongodb';

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-razorpay-signature');

    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || process.env.RAZORPAY_KEY_SECRET;

    if (webhookSecret && !webhookSecret.includes('placeholder') && signature) {
      const expectedSignature = crypto
        .createHmac('sha256', webhookSecret)
        .update(rawBody)
        .digest('hex');

      if (expectedSignature !== signature) {
        return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 400 });
      }
    }

    const event = JSON.parse(rawBody);
    const eventType = event.event;
    const payment = event.payload?.payment?.entity;
    const order = event.payload?.order?.entity;

    const orderId = payment?.order_id || order?.id;
    const paymentId = payment?.id;

    if (orderId) {
      const client = await clientPromise;
      const db = client.db();

      if (eventType === 'payment.captured' || eventType === 'order.paid') {
        await db.collection('orders').updateOne(
          { orderId },
          {
            $set: {
              status: 'PAID',
              paymentId: paymentId || undefined,
              updatedAt: new Date().toISOString()
            }
          }
        );
      } else if (eventType === 'payment.failed') {
        await db.collection('orders').updateOne(
          { orderId },
          {
            $set: {
              status: 'FAILED',
              paymentId: paymentId || undefined,
              updatedAt: new Date().toISOString()
            }
          }
        );
      }
    }

    return NextResponse.json({ success: true, received: true });
  } catch (error) {
    console.error('Razorpay Webhook Error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
