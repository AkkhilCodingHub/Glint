import LegalLayout from '@/components/LegalLayout';
import Link from 'next/link';

export default function FAQPage() {
  const content = (
    <>
      <h2>1. HOW CAN I TRACK MY ORDER?</h2>
      <p>Once your order is shipped, you will receive a tracking ID via SMS/Email. You can also track your shipment directly on our <Link href="/track-order" style={{ textDecoration: 'underline', color: 'inherit' }}>Track Your Order</Link> page.</p>

      <h2>2. WHAT IS YOUR RETURN AND EXCHANGE POLICY?</h2>
      <p>We offer a 7-day return and exchange policy on all unworn artificial jewelry and watches. For details, please check our <Link href="/returns" style={{ textDecoration: 'underline', color: 'inherit' }}>Returns Policy</Link> and <Link href="/policy" style={{ textDecoration: 'underline', color: 'inherit' }}>Exchange Policy</Link>.</p>

      <h2>3. WHAT ARE THE DELIVERY CHARGES & TIMES?</h2>
      <p>We offer FREE express shipping across India on all orders above ₹999. Orders below ₹999 carry a flat ₹99 shipping fee. Delivery takes 3–5 business days depending on your location.</p>

      <h2>4. DO YOU OFFER CASH ON DELIVERY (COD)?</h2>
      <p>Yes! Cash on Delivery is available for most pin codes in India. You can select COD at checkout.</p>

      <h2>5. HOW DO I JOIN THE MEMBERS CLUB & CLAIM AURA POINTS?</h2>
      <p>You can join by visiting our <Link href="/members" style={{ textDecoration: 'underline', color: 'inherit' }}>Members Club</Link> page. Upon joining, you secure 1,000+ AURA points which unlock exclusive, member-only drops and discounts.</p>

      <h2>6. HOW CAN I CONTACT CUSTOMER SUPPORT?</h2>
      <p>Please reach out to us at <strong>neota.pvt.ltd@gmail.com</strong> or visit our <Link href="/contact" style={{ textDecoration: 'underline', color: 'inherit' }}>Contact Us</Link> page. We respond to all queries within 24 hours.</p>
    </>
  );

  return <LegalLayout title='FREQUENTLY ASKED QUESTIONS' content={content} />;
}
