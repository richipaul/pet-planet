// ===== Product Types =====
export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  features: string[];
  inStock: boolean;
  badge?: 'new' | 'bestseller' | 'sale' | 'limited';
  petType: PetType;
  weight?: string;
  nutritionFacts?: NutritionFact[];
}

export type ProductCategory =
  | 'food'
  | 'treats'
  | 'toys'
  | 'accessories'
  | 'grooming'
  | 'health'
  | 'beds'
  | 'clothing';

export type PetType = 'dog' | 'cat' | 'bird' | 'fish' | 'small-pet' | 'all';

export interface NutritionFact {
  label: string;
  value: string;
}

// ===== Service Types =====
export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: string;
  price: number;
  icon: string;
  features: string[];
  image: string;
}

export type ServiceCategory = 'grooming' | 'veterinary' | 'training' | 'boarding' | 'daycare';

// ===== Cart Types =====
export interface CartItem {
  product: Product;
  quantity: number;
}

// ===== User Types =====
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  loyaltyPoints: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  pets: Pet[];
  addresses: Address[];
}

export interface Pet {
  id: string;
  name: string;
  type: PetType;
  breed: string;
  age: number;
  weight: number;
  image?: string;
  dietaryPreferences?: string[];
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}

// ===== Blog Types =====
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorImage: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  likes: number;
  comments: number;
}

// ===== Order Types =====
export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  deliveryDate?: string;
}

// ===== Testimonial Types =====
export interface Testimonial {
  id: string;
  name: string;
  pet: string;
  rating: number;
  comment: string;
  avatar: string;
}

// ===== Navigation Types =====
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
