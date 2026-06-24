import type { Metadata } from 'next';
import ServicesPageContent from './ServicesPageContent';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Book expert pet care services — grooming, vet checkups, training, boarding, and daycare. Certified professionals ready to pamper your pet.',
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
