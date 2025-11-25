import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FilterState } from '../types';
import { getUniqueBrands, getUniqueTypes, getPriceRange, getVolumeRange } from '../utils/filters';
import { useProducts } from '../context/ProductContext';
import { storage } from '../utils/storage';
import { XMarkIcon, FunnelIcon } from '@heroicons/react/24/outline';
import SearchInput from './SearchInput';

interface FiltersProps {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  isMobile?: boolean;
}

export default function Filters({ filters, setFilters, isMobile = false }: FiltersProps) {
  const { products } = useProducts();
  const [isOpen, setIsOpen] = useState(!isMobile);
  const brands = getUniqueBrands(products);
  const types = getUniqueTypes(products);
  const [priceRange, volumeRange] = [getPriceRange(products), getVolumeRange(products)];

  // Локальное состояние для фильтров (не вызывает ререндер товаров)
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);

  // Синхронизируем локальные фильтры с основными при их изменении извне
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  // Загружаем сохраненные фильтры только при монтировании
  useEffect(() => {
    const savedFilters = storage.getFilters();
    if (Object.keys(savedFilters).length > 0) {
      setFilters((prevFilters) => {
        const mergedFilters = { ...prevFilters, ...savedFilters };
        setLocalFilters(mergedFilters);
        return mergedFilters;
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Применяем фильтры при нажатии кнопки
  const applyFilters = useCallback(() => {
    setFilters(localFilters);
    storage.setFilters(localFilters);
  }, [localFilters, setFilters]);

  const handleSearchChange = useCallback((value: string) => {
    setLocalFilters((prev) => ({ ...prev, searchQuery: value }));
  }, []);

  const handleBrandToggle = (brand: string) => {
    const newBrands = localFilters.brands.includes(brand)
      ? localFilters.brands.filter((b) => b !== brand)
      : [...localFilters.brands, brand];
    setLocalFilters((prev) => ({ ...prev, brands: newBrands }));
    // Применяем чекбоксы мгновенно
    const updatedFilters = { ...localFilters, brands: newBrands };
    setFilters(updatedFilters);
    storage.setFilters(updatedFilters);
  };

  const handleTypeToggle = (type: string) => {
    const newTypes = localFilters.types.includes(type)
      ? localFilters.types.filter((t) => t !== type)
      : [...localFilters.types, type];
    setLocalFilters((prev) => ({ ...prev, types: newTypes }));
    // Применяем чекбоксы мгновенно
    const updatedFilters = { ...localFilters, types: newTypes };
    setFilters(updatedFilters);
    storage.setFilters(updatedFilters);
  };

  const resetFilters = () => {
    const newFilters: FilterState = {
      brands: [],
      priceRange: priceRange,
      volumeRange: volumeRange,
      types: [],
      sortBy: 'popularity',
      searchQuery: '',
    };
    setLocalFilters(newFilters);
    setFilters(newFilters);
    storage.setFilters({});
  };

  const hasActiveFilters =
    localFilters.brands.length > 0 ||
    localFilters.types.length > 0 ||
    localFilters.priceRange[0] !== priceRange[0] ||
    localFilters.priceRange[1] !== priceRange[1] ||
    localFilters.volumeRange[0] !== volumeRange[0] ||
    localFilters.volumeRange[1] !== volumeRange[1] ||
    localFilters.searchQuery.trim() !== '';

  const hasChanges = JSON.stringify(localFilters) !== JSON.stringify(filters);

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Поиск
        </label>
        <SearchInput
          value={localFilters.searchQuery}
          onChange={handleSearchChange}
          placeholder="Название, описание..."
        />
      </div>

      {/* Brands */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Бренды
        </label>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={localFilters.brands.includes(brand)}
                onChange={() => handleBrandToggle(brand)}
                className="w-4 h-4 text-roxel-highlight focus:ring-roxel-highlight border-gray-300 rounded"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Types */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Тип краски
        </label>
        <div className="space-y-2">
          {types.map((type) => (
            <label key={type} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={localFilters.types.includes(type)}
                onChange={() => handleTypeToggle(type)}
                className="w-4 h-4 text-roxel-highlight focus:ring-roxel-highlight border-gray-300 rounded"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Цена: {localFilters.priceRange[0]} - {localFilters.priceRange[1]} ₽
        </label>
        <div className="flex space-x-2">
          <input
            type="number"
            value={localFilters.priceRange[0]}
            onChange={(e) =>
              setLocalFilters((prev) => ({
                ...prev,
                priceRange: [Number(e.target.value) || 0, prev.priceRange[1]],
              }))
            }
            min={priceRange[0]}
            max={priceRange[1]}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          <input
            type="number"
            value={localFilters.priceRange[1]}
            onChange={(e) =>
              setLocalFilters((prev) => ({
                ...prev,
                priceRange: [prev.priceRange[0], Number(e.target.value) || 0],
              }))
            }
            min={priceRange[0]}
            max={priceRange[1]}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      {/* Volume Range */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Объём: {localFilters.volumeRange[0]} - {localFilters.volumeRange[1]} л
        </label>
        <div className="flex space-x-2">
          <input
            type="number"
            step="0.5"
            value={localFilters.volumeRange[0]}
            onChange={(e) =>
              setLocalFilters((prev) => ({
                ...prev,
                volumeRange: [Number(e.target.value) || 0, prev.volumeRange[1]],
              }))
            }
            min={volumeRange[0]}
            max={volumeRange[1]}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          <input
            type="number"
            step="0.5"
            value={localFilters.volumeRange[1]}
            onChange={(e) =>
              setLocalFilters((prev) => ({
                ...prev,
                volumeRange: [prev.volumeRange[0], Number(e.target.value) || 0],
              }))
            }
            min={volumeRange[0]}
            max={volumeRange[1]}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Сортировка
        </label>
        <select
          value={localFilters.sortBy}
          onChange={(e) => {
            const newSortBy = e.target.value as FilterState['sortBy'];
            setLocalFilters((prev) => ({ ...prev, sortBy: newSortBy }));
            // Применяем сортировку мгновенно
            const updatedFilters = { ...localFilters, sortBy: newSortBy };
            setFilters(updatedFilters);
            storage.setFilters(updatedFilters);
          }}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-roxel-highlight focus:border-transparent"
        >
          <option value="popularity">По популярности</option>
          <option value="price-asc">Цена: по возрастанию</option>
          <option value="price-desc">Цена: по убыванию</option>
          <option value="name">По названию</option>
        </select>
      </div>

      {/* Apply Button */}
      {hasChanges && (
        <button
          onClick={applyFilters}
          className="w-full px-4 py-2 bg-roxel-highlight text-white rounded-lg font-semibold hover:bg-roxel-highlight/90 transition-colors"
        >
          Применить фильтры
        </button>
      )}

      {/* Reset */}
      {hasActiveFilters && (
        <button
          onClick={resetFilters}
          className="w-full px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Сбросить фильтры
        </button>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="fixed bottom-6 right-6 z-40 bg-roxel-highlight text-white p-4 rounded-full shadow-lg hover:bg-roxel-highlight/90 transition-colors md:hidden"
        >
          <FunnelIcon className="w-6 h-6" />
        </button>

        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed right-0 top-0 h-full w-80 bg-white dark:bg-gray-800 shadow-xl z-50 p-6 overflow-y-auto md:hidden"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Фильтры</h2>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  >
                    <XMarkIcon className="w-6 h-6" />
                  </button>
                </div>
                <FilterContent />
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Фильтры</h2>
      <FilterContent />
    </div>
  );
}

