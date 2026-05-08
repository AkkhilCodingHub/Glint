import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email, phone, memberId, auraPoints } = await request.json();

    const adminMessage = `🌟 *NEW MEMBER JOINED - GLINT*\n\nMember ID: #${memberId}\nEmail: ${email}\nPhone: ${phone}\nAura Points: ${auraPoints}\n\nOur community is growing!`;
    const welcomeMessage = `Welcome to the GLINT Members Club! You have successfully secured ${auraPoints} AURA points. Stay tuned for early access drops.`;

    // 1. Log to Admin Notifications (Mock)
    console.log(`[ADMIN NOTIFICATION]: Member #${memberId} joined (${email})`);

    // 2. Simulate WhatsApp/SMS to Admin
    console.log(`[WHATSAPP SENT TO ADMIN]: ${adminMessage}`);

    // 3. Simulate Email to Member
    console.log(`[EMAIL SENT TO ${email}]: ${welcomeMessage}`);

    return NextResponse.json({ 
      success: true, 
      message: "Membership notifications triggered successfully" 
    });
  } catch (error) {
    console.error('Notification Error:', error);
    return NextResponse.json({ error: 'Failed to trigger notifications' }, { status: 500 });
  }
}
