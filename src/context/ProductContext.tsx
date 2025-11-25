import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Product } from '../types';
import { storage } from '../utils/storage';

interface ProductContextType {
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Product) => void;
  deleteProduct: (id: string) => void;
  refreshProducts: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProductsState] = useState<Product[]>([]);

  const refreshProducts = useCallback(() => {
    setProductsState(storage.getProducts());
  }, []);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  const setProducts = (newProducts: Product[]) => {
    storage.setProducts(newProducts);
    setProductsState(newProducts);
  };

  const addProduct = (product: Product) => {
    const newProducts = [...products, product];
    setProducts(newProducts);
  };

  const updateProduct = (id: string, updatedProduct: Product) => {
    const newProducts = products.map((p: Product) => (p.id === id ? updatedProduct : p));
    setProducts(newProducts);
  };

  const deleteProduct = (id: string) => {
    const newProducts = products.filter((p: Product) => p.id !== id);
    setProducts(newProducts);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        setProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        refreshProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductProvider');
  }
  return context;
};

