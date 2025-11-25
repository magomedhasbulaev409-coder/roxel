import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useProducts } from '../context/ProductContext';
import { Product, AdminLog } from '../types';
import { storage } from '../utils/storage';
import productsData from '../data/products.json';
import { PlusIcon, PencilIcon, TrashIcon, ArrowDownTrayIcon, ArrowUpTrayIcon, ArrowPathIcon, ClockIcon } from '@heroicons/react/24/outline';
import ProductForm from '../components/ProductForm';

export default function Admin() {
  const { products, addProduct, updateProduct, deleteProduct, setProducts } = useProducts();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showLogs, setShowLogs] = useState(false);
  const [credentials, setCredentials] = useState(storage.getAdminCredentials());
  const [logs, setLogs] = useState<AdminLog[]>([]);
  const currentAdmin = storage.getCurrentAdmin();

  useEffect(() => {
    setLogs(storage.getAdminLogs());
  }, []);

  const logAction = (action: string, details: string) => {
    if (currentAdmin) {
      storage.addAdminLog({
        adminEmail: currentAdmin.email,
        action,
        details,
      });
      setLogs(storage.getAdminLogs());
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
    logAction('Редактирование товара', `Открыта форма редактирования товара: ${product.name}`);
  };

  const handleDelete = (id: string) => {
    const product = products.find((p) => p.id === id);
    if (confirm('Вы уверены, что хотите удалить этот товар?')) {
      deleteProduct(id);
      logAction('Удаление товара', `Товар удален: ${product?.name || id}`);
    }
  };

  const handleFormClose = useCallback(() => {
    setShowForm(false);
    setEditingProduct(null);
  }, []);

  const handleFormSubmit = useCallback((productData: Product) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      logAction('Обновление товара', `Товар обновлен: ${productData.name} (ID: ${productData.id})`);
    } else {
      addProduct(productData);
      logAction('Добавление товара', `Новый товар добавлен: ${productData.name} (ID: ${productData.id})`);
    }
    setShowForm(false);
    setEditingProduct(null);
  }, [editingProduct, updateProduct, addProduct]);

  const handleExport = () => {
    const dataStr = JSON.stringify(products, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'roxel-products.json';
    link.click();
    URL.revokeObjectURL(url);
    logAction('Экспорт товаров', `Экспортировано ${products.length} товаров в JSON`);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const imported = JSON.parse(event.target?.result as string);
            if (Array.isArray(imported)) {
              setProducts(imported);
              logAction('Импорт товаров', `Импортировано ${imported.length} товаров из JSON`);
              alert('Товары успешно импортированы!');
            } else {
              alert('Неверный формат файла');
            }
          } catch (error) {
            alert('Ошибка при чтении файла');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleReset = () => {
    if (confirm('Вы уверены, что хотите сбросить все товары к значениям по умолчанию?')) {
      setProducts(productsData as Product[]);
      logAction('Сброс товаров', 'Все товары сброшены к значениям по умолчанию');
      alert('Товары сброшены к значениям по умолчанию!');
    }
  };

  const handleChangePassword = () => {
    const newPassword = prompt('Введите новый пароль:');
    if (newPassword && newPassword.trim()) {
      const newCredentials = { ...credentials, password: newPassword.trim() };
      storage.setAdminCredentials(newCredentials);
      setCredentials(newCredentials);
      logAction('Изменение пароля', 'Пароль администратора изменен');
      alert('Пароль успешно изменён!');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Админ-панель
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Управление товарами ({products.length})
              {currentAdmin && (
                <span className="ml-2 text-sm">
                  • Администратор: {currentAdmin.username} ({currentAdmin.email})
                </span>
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-roxel-highlight text-white rounded-lg hover:bg-roxel-highlight/90 transition-colors"
            >
              <PlusIcon className="w-5 h-5" />
              <span>Добавить товар</span>
            </button>
            <button
              onClick={handleExport}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <ArrowDownTrayIcon className="w-5 h-5" />
              <span>Экспорт JSON</span>
            </button>
            <button
              onClick={handleImport}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ArrowUpTrayIcon className="w-5 h-5" />
              <span>Импорт JSON</span>
            </button>
            <button
              onClick={handleReset}
              className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              <ArrowPathIcon className="w-5 h-5" />
              <span>Сброс</span>
            </button>
            <button
              onClick={handleChangePassword}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Изменить пароль
            </button>
            <button
              onClick={() => {
                setShowLogs(!showLogs);
                if (!showLogs) {
                  setLogs(storage.getAdminLogs());
                }
              }}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <ClockIcon className="w-5 h-5" />
              <span>Логи ({logs.length})</span>
            </button>
          </div>
        </div>
      </motion.div>

      {showLogs && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Журнал действий</h2>
          <div className="max-h-96 overflow-y-auto space-y-2">
            {logs.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400 text-center py-8">
                Логи отсутствуют
              </p>
            ) : (
              logs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border-l-4 border-roxel-highlight"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{log.action}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{log.details}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(log.timestamp).toLocaleString('ru-RU')}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{log.adminEmail}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Изображение
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Название
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Бренд
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Цена
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Объём
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Тип
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {products.map((product) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {product.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500 dark:text-gray-400">{product.brand}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {product.price} ₽
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {product.volume} л
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500 dark:text-gray-400">{product.type}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <PencilIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ProductForm
        key={editingProduct?.id || 'new'}
        product={editingProduct}
        onSubmit={handleFormSubmit}
        onClose={handleFormClose}
        isOpen={showForm}
      />
    </div>
  );
}

