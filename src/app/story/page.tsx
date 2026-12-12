import LegalLayout from '@/components/LegalLayout';

export default function StoryPage() {
  const content = (
    <>
      <p>This is the story page for GLINT. We are currently updating our documentation to provide you with the most accurate information.</p>
      <p>For immediate assistance, please contact our support team at neota.pvt.ltd@gmail.com.</p>
    </>
  );

  return <LegalLayout title='THE MOVIE SO FAR' content={content} />;
}
