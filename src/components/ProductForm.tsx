import { useState, Fragment, useRef, useEffect, useCallback } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { Product } from '../types';

interface ProductFormProps {
  product: Product | null;
  onSubmit: (product: Product) => void;
  onClose: () => void;
  isOpen?: boolean;
}

export default function ProductForm({ product, onSubmit, onClose, isOpen = true }: ProductFormProps) {
  const getInitialFormData = useCallback((): Product => ({
    id: product?.id || `p${Date.now()}`,
    name: product?.name || '',
    brand: product?.brand || '',
    price: product?.price || 0,
    volume: product?.volume || 1,
    type: product?.type || '',
    image: product?.image || '',
    shortDescription: product?.shortDescription || '',
    description: product?.description || '',
    characteristics: {
      base: product?.characteristics?.base || '',
      coverage: product?.characteristics?.coverage || '',
      dryingTime: product?.characteristics?.dryingTime || '',
      manufacturer: product?.characteristics?.manufacturer || '',
    },
    tags: product?.tags || [],
  }), [product]);

  const [formData, setFormData] = useState<Product>(getInitialFormData);
  const [tagInput, setTagInput] = useState('');
  const productIdRef = useRef(product?.id);

  // Обновляем форму только если изменился product.id
  useEffect(() => {
    if (productIdRef.current !== product?.id) {
      productIdRef.current = product?.id;
      setFormData(getInitialFormData());
    }
  }, [product?.id, getInitialFormData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData((prev: Product) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData((prev: Product) => ({
      ...prev,
      tags: prev.tags.filter((t: string) => t !== tag),
    }));
  };

  if (!isOpen) return null;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <div className="fixed inset-0 bg-black bg-opacity-50" />
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-3xl transform overflow-hidden rounded-2xl bg-white dark:bg-gray-800 p-6 text-left align-middle shadow-xl transition-all max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-start mb-4">
                  <Dialog.Title className="text-2xl font-bold text-gray-900 dark:text-white">
                    {product ? 'Редактировать товар' : 'Добавить товар'}
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  >
                    <XMarkIcon className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Название *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: Product) => ({ ...prev, name: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Бренд *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.brand}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: Product) => ({ ...prev, brand: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Цена (₽) *
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={formData.price}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: Product) => ({ ...prev, price: Number(e.target.value) || 0 }))}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Объём (л) *
                      </label>
                      <input
                        type="number"
                        required
                        min="0.5"
                        step="0.5"
                        value={formData.volume}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: Product) => ({ ...prev, volume: Number(e.target.value) || 0 }))}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Тип *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.type}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: Product) => ({ ...prev, type: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Интерьерная, Фасадная, Автомобильная..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      URL изображения *
                    </label>
                    <input
                      type="url"
                      required
                      value={formData.image}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: Product) => ({ ...prev, image: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Краткое описание *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.shortDescription}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev: Product) => ({ ...prev, shortDescription: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Полное описание *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.description}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData((prev: Product) => ({ ...prev, description: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        База
                      </label>
                      <input
                        type="text"
                        value={formData.characteristics.base}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFormData((prev: Product) => ({
                            ...prev,
                            characteristics: { ...prev.characteristics, base: e.target.value },
                          }))
                        }
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Укрывистость
                      </label>
                      <input
                        type="text"
                        value={formData.characteristics.coverage}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFormData((prev: Product) => ({
                            ...prev,
                            characteristics: { ...prev.characteristics, coverage: e.target.value },
                          }))
                        }
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Время высыхания
                      </label>
                      <input
                        type="text"
                        value={formData.characteristics.dryingTime}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFormData((prev: Product) => ({
                            ...prev,
                            characteristics: { ...prev.characteristics, dryingTime: e.target.value },
                          }))
                        }
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Производитель
                      </label>
                      <input
                        type="text"
                        value={formData.characteristics.manufacturer || ''}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setFormData((prev: Product) => ({
                            ...prev,
                            characteristics: { ...prev.characteristics, manufacturer: e.target.value },
                          }))
                        }
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Теги
                    </label>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={tagInput}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTagInput(e.target.value)}
                        onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddTag();
                          }
                        }}
                        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        placeholder="Добавить тег"
                      />
                      <button
                        type="button"
                        onClick={handleAddTag}
                        className="px-4 py-2 bg-roxel-highlight text-white rounded-lg hover:bg-roxel-highlight/90"
                      >
                        Добавить
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-roxel-accent/10 dark:bg-roxel-accent/20 rounded-full text-sm text-roxel-accent dark:text-roxel-highlight flex items-center gap-2"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(tag)}
                            className="text-roxel-highlight hover:text-red-600"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Отмена
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-roxel-highlight text-white rounded-lg hover:bg-roxel-highlight/90"
                    >
                      {product ? 'Сохранить' : 'Добавить'}
                    </button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}

