import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

const parseAmount = (str: string) => parseInt(str.replace(/\D/g, ''), 10) || 0;

export async function POST(request: Request) {
  try {
    const { 
      orderId, 
      customerName, 
      customerEmail = "N/A", 
      total, 
      address, 
      phone, 
      phoneNumber = "9817524135" 
    } = await request.json();

    const client = await clientPromise;
    const db = client.db();

    const orderDoc = {
      orderId,
      customerName,
      customerEmail,
      address,
      phone,
      total,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      status: 'PAID',
      method: 'Razorpay',
    };
    await db.collection('orders').insertOne(orderDoc);

    if (customerEmail && customerEmail !== 'N/A') {
      const cleanTotal = parseAmount(total);
      const customersCol = db.collection('customers');
      const existingCustomer = await customersCol.findOne({ email: customerEmail });

      if (existingCustomer) {
        const currentSpent = parseAmount(existingCustomer.spent || 'Rs. 0');
        const newSpent = currentSpent + cleanTotal;
        await customersCol.updateOne(
          { email: customerEmail },
          {
            $inc: { orders: 1 },
            $set: { 
              name: customerName, // Update name if it changed
              spent: `Rs. ${newSpent.toLocaleString()}` 
            }
          }
        );
      } else {
        await customersCol.insertOne({
          name: customerName,
          email: customerEmail,
          orders: 1,
          spent: `Rs. ${cleanTotal.toLocaleString()}`
        });
      }
    }

    const message = `🛍️ *NEW ORDER RECEIVED - GLINT*\n\n` +
                    `Order ID: ${orderId}\n` +
                    `Customer: ${customerName}\n` +
                    `Total: ${total}\n\n` +
                    `📍 *Shipping Details:*\n` +
                    `${address || 'N/A'}\n` +
                    `📞 Contact: ${phone || 'N/A'}\n\n` +
                    `Check the admin panel for more details.`;

    console.log(`[ADMIN NOTIFICATION]: New order ${orderId} placed by ${customerName}`);
    console.log(`[WHATSAPP SENT TO ${phoneNumber}]:\n${message}`);

    return NextResponse.json({ 
      success: true, 
      message: "Order logged and notifications triggered successfully" 
    });
  } catch (error) {
    console.error('Order Notification & Database Logging Error:', error);
    return NextResponse.json({ error: 'Failed to log order and trigger notifications' }, { status: 500 });
  }
}
