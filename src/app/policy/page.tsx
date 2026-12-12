import LegalLayout from '@/components/LegalLayout';

export default function PolicyPage() {
  const content = (
    <>
      <p>At GLINT, we strive for excellence in every piece we create. If you are not entirely satisfied with your purchase, we are here to help with our exchange policy.</p>
      
      <h2>EXCHANGE WINDOW</h2>
      <p>You have 7 days from the date of delivery to initiate an exchange for your items. All items must be in their original, unworn condition with all tags and packaging intact.</p>
      
      <h2>ELIGIBILITY</h2>
      <ul>
        <li>Items must not have been worn, used, or altered.</li>
        <li>Custom-made or personalized items are not eligible for exchange.</li>
        <li>Proof of purchase is required for all exchanges.</li>
      </ul>

      <h2>PROCESS</h2>
      <p>To start an exchange, please visit our &quot;Start Your Exchange&quot; page or contact our support team at neota.pvt.ltd@gmail.com. Once your request is approved, you will receive instructions on how to send your item back to us.</p>
    </>
  );

  return <LegalLayout title="EXCHANGE POLICY" content={content} />;
}
