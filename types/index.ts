// Product and Cart Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: 'men' | 'women' | 'couples' | 'accessories';
  featured?: boolean;
  bestSeller?: boolean;
  inStock: boolean;
  rating?: number;
  reviews?: number;
}

export interface Medicine {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'sexual-wellness' | 'general-health' | 'supplements' | 'personal-care';
  usage?: string;
  dosage?: string;
  warnings?: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  type: 'product' | 'medicine';
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
}
