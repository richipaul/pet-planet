import type { Metadata } from 'next';
import ShopPageContent from './ShopPageContent';

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Browse our collection of 1200+ premium pet products. Find the best food, toys, accessories, and more for your pets.',
};

export default function ShopPage() {
  return <ShopPageContent />;
}
