import { motion } from 'framer-motion';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden cursor-pointer group"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-roxel-highlight text-white px-3 py-1 rounded-full text-sm font-semibold">
          {product.brand}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
          {product.shortDescription}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-roxel-highlight">{product.price} ₽</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{product.volume} л</p>
          </div>
          <div className="px-3 py-1 bg-roxel-accent/10 dark:bg-roxel-accent/20 rounded-full">
            <span className="text-sm font-medium text-roxel-accent dark:text-roxel-highlight">
              {product.type}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

