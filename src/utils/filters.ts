import { Product, FilterState } from '../types';

export const filterProducts = (products: Product[], filters: FilterState): Product[] => {
  let filtered = [...products];

  // Search query
  if (filters.searchQuery.trim()) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query)
    );
  }

  // Brands
  if (filters.brands.length > 0) {
    filtered = filtered.filter((product) => filters.brands.includes(product.brand));
  }

  // Price range
  filtered = filtered.filter(
    (product) => product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
  );

  // Volume range
  filtered = filtered.filter(
    (product) => product.volume >= filters.volumeRange[0] && product.volume <= filters.volumeRange[1]
  );

  // Types
  if (filters.types.length > 0) {
    filtered = filtered.filter((product) => filters.types.includes(product.type));
  }

  // Sorting
  switch (filters.sortBy) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'popularity':
      // Simple popularity based on id (can be enhanced)
      filtered.sort((a, b) => a.id.localeCompare(b.id));
      break;
  }

  return filtered;
};

export const getUniqueBrands = (products: Product[]): string[] => {
  return Array.from(new Set(products.map((p) => p.brand))).sort();
};

export const getUniqueTypes = (products: Product[]): string[] => {
  return Array.from(new Set(products.map((p) => p.type))).sort();
};

export const getPriceRange = (products: Product[]): [number, number] => {
  if (products.length === 0) return [0, 10000];
  const prices = products.map((p) => p.price);
  return [Math.min(...prices), Math.max(...prices)];
};

export const getVolumeRange = (products: Product[]): [number, number] => {
  if (products.length === 0) return [0, 10];
  const volumes = products.map((p) => p.volume);
  return [Math.min(...volumes), Math.max(...volumes)];
};

