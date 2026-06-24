import type { Metadata } from 'next';
import ContactPageContent from './ContactPageContent';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with PawPlanet. We are here to help you with your pet care needs 24/7.',
};

export default function ContactPage() {
  return <ContactPageContent />;
}
