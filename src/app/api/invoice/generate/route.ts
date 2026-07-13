import { NextResponse } from 'next/server';
import { generateInvoicePDF } from '@/lib/generateInvoice';

export async function POST(request: Request) {
  try {
    const { orderId } = await request.json();

    // In a real app, you would fetch order details from your database here
    // Mocking order data based on the ID
    const mockOrderData = {
      id: orderId,
      customer: 'Alex Johnson', // Default for now
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      items: [
        { name: 'Iced Cuban Link Chain', quantity: 1, price: 4999 },
        { name: 'Solitaire Diamond Ring', quantity: 1, price: 1999 }
      ],
      total: 'Rs. 6,998'
    };

    const pdfBuffer = await generateInvoicePDF(mockOrderData);

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Invoice-${orderId}.pdf"`,
      },
    });
  } catch (error) {
    console.error('Invoice Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate invoice' }, { status: 500 });
  }
}
