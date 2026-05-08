import { NextResponse } from 'next/server';

// In a real app, this would use a database and a real WhatsApp API (like Twilio or Meta)
export async function POST(request: Request) {
  try {
    const { orderId, customerName, total, address, phone, phoneNumber = "9817524135" } = await request.json();

    const message = `🛍️ *NEW ORDER RECEIVED - GLINT*\n\n` +
                    `Order ID: ${orderId}\n` +
                    `Customer: ${customerName}\n` +
                    `Total: ${total}\n\n` +
                    `📍 *Shipping Details:*\n` +
                    `${address || 'N/A'}\n` +
                    `📞 Contact: ${phone || 'N/A'}\n\n` +
                    `Check the admin panel for more details.`;

    // 1. Log to Admin Notifications (Mock)
    console.log(`[ADMIN NOTIFICATION]: New order ${orderId} placed by ${customerName}`);

    // 2. Simulate WhatsApp Send
    console.log(`[WHATSAPP SENT TO ${phoneNumber}]:\n${message}`);

    // Here you would integrate with an actual service like:
    // const res = await fetch('https://api.whatsapp.com/...', { ... });

    return NextResponse.json({ 
      success: true, 
      message: "Admin and WhatsApp notifications triggered successfully" 
    });
  } catch (error) {
    console.error('Notification Error:', error);
    return NextResponse.json({ error: 'Failed to trigger notifications' }, { status: 500 });
  }
}
