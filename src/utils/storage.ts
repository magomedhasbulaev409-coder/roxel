import { Product, FilterState, AdminCredentials, AdminUser, AdminLog } from '../types';
import { STORAGE_KEYS, DEFAULT_ADMIN_USERNAME, DEFAULT_ADMIN_PASSWORD } from '../constants';
import productsData from '../data/products.json';

export const storage = {
  // Products
  getProducts: (): Product[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return productsData as Product[];
      }
    }
    return productsData as Product[];
  },

  setProducts: (products: Product[]): void => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },

  // Admin credentials
  getAdminCredentials: (): AdminCredentials => {
    const stored = localStorage.getItem(STORAGE_KEYS.ADMIN_CREDENTIALS);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return { username: DEFAULT_ADMIN_USERNAME, password: DEFAULT_ADMIN_PASSWORD };
      }
    }
    return { username: DEFAULT_ADMIN_USERNAME, password: DEFAULT_ADMIN_PASSWORD };
  },

  setAdminCredentials: (credentials: AdminCredentials): void => {
    localStorage.setItem(STORAGE_KEYS.ADMIN_CREDENTIALS, JSON.stringify(credentials));
  },

  // Authentication
  isAuthenticated: (): boolean => {
    return localStorage.getItem(STORAGE_KEYS.IS_AUTHENTICATED) === 'true';
  },

  setAuthenticated: (value: boolean): void => {
    localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, value.toString());
  },

  // Filters
  getFilters: (): Partial<FilterState> => {
    const stored = localStorage.getItem(STORAGE_KEYS.FILTERS);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return {};
      }
    }
    return {};
  },

  setFilters: (filters: Partial<FilterState>): void => {
    localStorage.setItem(STORAGE_KEYS.FILTERS, JSON.stringify(filters));
  },

  // Theme
  getTheme: (): 'light' | 'dark' => {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME);
    return (stored === 'dark' || stored === 'light') ? stored : 'light';
  },

  setTheme: (theme: 'light' | 'dark'): void => {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },

  // Current admin
  getCurrentAdmin: (): AdminUser | null => {
    const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_ADMIN);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }
    return null;
  },

  setCurrentAdmin: (admin: AdminUser | null): void => {
    if (admin) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_ADMIN, JSON.stringify(admin));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_ADMIN);
    }
  },

  // Admin users
  getAdminUsers: (): AdminUser[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.ADMIN_USERS);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  },

  setAdminUsers: (users: AdminUser[]): void => {
    localStorage.setItem(STORAGE_KEYS.ADMIN_USERS, JSON.stringify(users));
  },

  addAdminUser: (user: AdminUser): void => {
    const users = storage.getAdminUsers();
    users.push(user);
    storage.setAdminUsers(users);
  },

  // Admin logs
  getAdminLogs: (): AdminLog[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.ADMIN_LOGS);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  },

  addAdminLog: (log: Omit<AdminLog, 'id' | 'timestamp'>): void => {
    const logs = storage.getAdminLogs();
    const newLog: AdminLog = {
      ...log,
      id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
    };
    logs.unshift(newLog);
    // Keep only last 1000 logs
    if (logs.length > 1000) {
      logs.splice(1000);
    }
    localStorage.setItem(STORAGE_KEYS.ADMIN_LOGS, JSON.stringify(logs));
  },
};

