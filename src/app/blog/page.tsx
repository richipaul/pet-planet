import type { Metadata } from 'next';
import BlogPageContent from './BlogPageContent';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Expert pet care tips, nutrition guides, grooming advice, and heartwarming stories from the PawPlanet community.',
};

export default function BlogPage() {
  return <BlogPageContent />;
}
