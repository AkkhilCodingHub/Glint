import LegalLayout from '@/components/LegalLayout';

export default function ReturnsPage() {
  const content = (
    <>
      <p>At GLINT, customer satisfaction is our top priority. If you are not entirely satisfied with your purchase, we offer a straightforward return and exchange process.</p>

      <h2>7-DAY RETURN & EXCHANGE WINDOW</h2>
      <p>You have 7 days from the date of delivery to request a return or exchange. All returned items must be in their original, unworn, and unwashed condition, with all original tags, boxes, and packaging intact.</p>

      <h2>ELIGIBILITY FOR RETURNS</h2>
      <ul>
        <li>Artificial jewelry and watches must not show any signs of wear, scratches, or alterations.</li>
        <li>Premium perfumes can only be returned if the outer cellophane wrap is unopened and intact due to hygiene standards.</li>
        <li>Personalized, custom-made, or final sale items are not eligible for returns or exchanges.</li>
        <li>A valid proof of purchase (invoice or order confirmation) is required.</li>
      </ul>

      <h2>REFUND PROCESS</h2>
      <p>Once we receive and inspect your returned item (usually within 48 hours of receipt), we will process your refund or store credit:</p>
      <ul>
        <li>For prepaid orders, the refund will be credited back to your original payment method (Razorpay/Card/UPI) within 5–7 business days.</li>
        <li>For Cash on Delivery (COD) orders, we will issue a store coupon code of equivalent value or request bank details to process a direct bank transfer.</li>
      </ul>

      <h2>HOW TO START A RETURN OR EXCHANGE</h2>
      <p>To initiate a request, please email our support team at <strong>neota.pvt.ltd@gmail.com</strong> with your Order ID and photos of the item. Once approved, we will schedule a reverse pickup from your shipping address.</p>
    </>
  );

  return <LegalLayout title='RETURNS & EXCHANGES POLICY' content={content} />;
}
