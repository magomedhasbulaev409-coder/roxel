import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useProducts } from '../context/ProductContext';
import { FilterState } from '../types';
import { filterProducts, getPriceRange, getVolumeRange } from '../utils/filters';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import Filters from '../components/Filters';
import { Product } from '../types';

export default function Home() {
  const { products } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [displayCount, setDisplayCount] = useState(12);
  const [filters, setFilters] = useState<FilterState>(() => {
    const priceRange = getPriceRange(products);
    const volumeRange = getVolumeRange(products);
    return {
      brands: [],
      priceRange,
      volumeRange,
      types: [],
      sortBy: 'popularity',
      searchQuery: '',
    };
  });

  useEffect(() => {
    const priceRange = getPriceRange(products);
    const volumeRange = getVolumeRange(products);
    setFilters((prev) => ({
      ...prev,
      priceRange: prev.priceRange[0] === 0 && prev.priceRange[1] === 10000 ? priceRange : prev.priceRange,
      volumeRange: prev.volumeRange[0] === 0 && prev.volumeRange[1] === 10 ? volumeRange : prev.volumeRange,
    }));
  }, [products]);

  const filteredProducts = filterProducts(products, filters);
  const displayedProducts = filteredProducts.slice(0, displayCount);
  const hasMore = filteredProducts.length > displayCount;

  const handleProductClick = useCallback((product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  }, []);

  const handleLoadMore = useCallback(() => {
    setDisplayCount((prev) => prev + 12);
  }, []);

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Каталог красок <span className="text-roxel-highlight">ROXEL</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Найдено товаров: {filteredProducts.length}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="hidden lg:block">
          <Filters filters={filters} setFilters={setFilters} />
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {/* Mobile Filters */}
          <div className="lg:hidden mb-6">
            <Filters filters={filters} setFilters={setFilters} isMobile />
          </div>

          {displayedProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Товары не найдены. Попробуйте изменить фильтры.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {displayedProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard product={product} onClick={() => handleProductClick(product)} />
                  </motion.div>
                ))}
              </div>

              {hasMore && (
                <div className="text-center mt-8">
                  <button
                    onClick={handleLoadMore}
                    className="px-8 py-3 bg-roxel-highlight text-white rounded-lg font-semibold hover:bg-roxel-highlight/90 transition-colors"
                  >
                    Показать ещё
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleModalClose}
      />
    </div>
  );
}

