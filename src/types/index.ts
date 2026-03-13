export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  inStock: boolean;
  brand: string;
  description: string;
  image: string;
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc';
