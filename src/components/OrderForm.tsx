import { useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import emailjs from '@emailjs/browser';
import { Product } from '../types';
import { SHOP_ADDRESS, PHONE_NUMBER, EMAIL } from '../constants';
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';

interface OrderFormProps {
  product: Product;
  onClose: () => void;
}

export default function OrderForm({ product, onClose }: OrderFormProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    comment: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // EmailJS configuration
      // Note: User needs to set up EmailJS service and provide these IDs
      const serviceId = 'YOUR_SERVICE_ID';
      const templateId = 'YOUR_TEMPLATE_ID';
      const publicKey = 'YOUR_PUBLIC_KEY';

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_phone: formData.phone,
          message: formData.comment,
          product_name: product.name,
          product_price: product.price,
          to_email: EMAIL,
        },
        publicKey
      );

      setSubmitStatus('success');
      setTimeout(() => {
        setShowForm(false);
        setFormData({ name: '', phone: '', comment: '' });
        setSubmitStatus('idle');
      }, 2000);
    } catch (error) {
      console.error('EmailJS error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoLink = `mailto:${EMAIL}?subject=Заказ краски: ${product.name}&body=Имя: ${formData.name}%0D%0AТелефон: ${formData.phone}%0D%0AКомментарий: ${formData.comment}%0D%0A%0D%0AТовар: ${product.name} (${product.price} ₽)`;

  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-4 mb-4">
        <div className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <MapPinIcon className="w-5 h-5 text-roxel-highlight mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Адрес</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{SHOP_ADDRESS}</p>
          </div>
        </div>
        <div className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <PhoneIcon className="w-5 h-5 text-roxel-highlight mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Телефон</p>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="text-sm text-roxel-highlight hover:underline"
            >
              {PHONE_NUMBER}
            </a>
          </div>
        </div>
        <div className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <EnvelopeIcon className="w-5 h-5 text-roxel-highlight mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Email</p>
            <a
              href={`mailto:${EMAIL}`}
              className="text-sm text-roxel-highlight hover:underline"
            >
              {EMAIL}
            </a>
          </div>
        </div>
      </div>

      {!showForm ? (
        <div className="flex gap-3">
          <button
            onClick={() => setShowForm(true)}
            className="flex-1 bg-roxel-highlight text-white px-6 py-3 rounded-lg font-semibold hover:bg-roxel-highlight/90 transition-colors"
          >
            Оформить заказ
          </button>
          <a
            href={mailtoLink}
            className="px-6 py-3 border-2 border-roxel-highlight text-roxel-highlight rounded-lg font-semibold hover:bg-roxel-highlight/10 transition-colors"
          >
            Написать на почту
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Имя
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-roxel-highlight focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Телефон
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-roxel-highlight focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Комментарий
            </label>
            <textarea
              value={formData.comment}
              onChange={(e) => setFormData((prev) => ({ ...prev, comment: e.target.value }))}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-roxel-highlight focus:border-transparent"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-roxel-highlight text-white px-6 py-3 rounded-lg font-semibold hover:bg-roxel-highlight/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setFormData({ name: '', phone: '', comment: '' });
                setSubmitStatus('idle');
              }}
              className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Отмена
            </button>
          </div>
          {submitStatus === 'success' && (
            <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-lg text-sm">
              Заявка успешно отправлена!
            </div>
          )}
          {submitStatus === 'error' && (
            <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-lg text-sm">
              Ошибка отправки. Попробуйте использовать кнопку "Написать на почту".
            </div>
          )}
        </form>
      )}
    </div>
  );
}

