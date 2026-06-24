import type { Metadata } from 'next';
import AboutPageContent from './AboutPageContent';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about PawPlanet — our mission to revolutionize pet care with AI-powered recommendations, premium products, and expert services.',
};

export default function AboutPage() {
  return <AboutPageContent />;
}
