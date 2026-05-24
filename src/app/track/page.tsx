import LegalLayout from '@/components/LegalLayout';

export default function TrackPage() {
  const content = (
    <>
      <p>This is the track your order page for GLINT. We are currently updating our documentation to provide you with the most accurate information.</p>
      <p>For immediate assistance, please contact our support team at neota.pvt.ltd@gmail.com.</p>
    </>
  );

  return <LegalLayout title='TRACK YOUR ORDER' content={content} />;
}
