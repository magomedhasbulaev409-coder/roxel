import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { storage } from '../utils/storage';
import { AdminUser } from '../types';

interface LoginProps {
  setIsAuthenticated: (value: boolean) => void;
}

export default function Login({ setIsAuthenticated }: LoginProps) {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Only allow access for specific user: magaki / A121205m
    const ADMIN_USERNAME = 'magaki';
    const ADMIN_PASSWORD = 'A121205m';

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      const adminUser: AdminUser = {
        id: 'admin_magaki',
        email: 'magaki@roxel.com',
        username: ADMIN_USERNAME,
        createdAt: new Date().toISOString(),
      };
      storage.setCurrentAdmin(adminUser);
      storage.setAuthenticated(true);
      storage.addAdminLog({
        adminEmail: adminUser.email,
        action: 'Вход в систему',
        details: `Администратор ${adminUser.username} вошел в систему`,
      });
      setIsAuthenticated(true);
      navigate('/admin');
    } else {
      setError('Неверный логин или пароль');
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-roxel-primary via-roxel-secondary to-roxel-accent px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-roxel-accent to-roxel-highlight rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">R</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">ROXEL</h1>
          <p className="text-gray-600 dark:text-gray-400">Вход в админ-панель</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Логин
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-roxel-highlight focus:border-transparent"
              placeholder="Введите логин"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Пароль
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-roxel-highlight focus:border-transparent"
              placeholder="Введите пароль"
            />
          </div>

          {error && (
            <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-lg text-sm">
              {error}
            </div>
          )}


          <button
            type="submit"
            className="w-full bg-roxel-highlight text-white py-3 rounded-lg font-semibold hover:bg-roxel-highlight/90 transition-colors"
          >
            Войти
          </button>
        </form>
      </motion.div>
    </div>
  );
}

