export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  volume: number;
  type: string;
  image: string;
  shortDescription: string;
  description: string;
  characteristics: {
    base: string;
    coverage: string;
    dryingTime: string;
    manufacturer?: string;
  };
  tags: string[];
}

export interface FilterState {
  brands: string[];
  priceRange: [number, number];
  volumeRange: [number, number];
  types: string[];
  sortBy: 'price-asc' | 'price-desc' | 'name' | 'popularity';
  searchQuery: string;
}

export interface AdminCredentials {
  username: string;
  password: string;
  email?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  username: string;
  createdAt: string;
}

export interface AdminLog {
  id: string;
  adminEmail: string;
  action: string;
  details: string;
  timestamp: string;
}

