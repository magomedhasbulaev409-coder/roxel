import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { storage } from './utils/storage';
import Header from './components/Header';
import Home from './pages/Home';
import Admin from './pages/Admin';
import Login from './pages/Login';
import { ProductProvider } from './context/ProductContext';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(storage.isAuthenticated());

  useEffect(() => {
    // Initialize products if not exists
    const products = storage.getProducts();
    if (products.length === 0) {
      // Products will be initialized from products.json in storage.getProducts()
      storage.getProducts();
    }
  }, []);

  return (
    <ThemeProvider>
      <ProductProvider>
        <Router>
          <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
            <Header isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/admin"
                element={
                  isAuthenticated ? (
                    <Admin />
                  ) : (
                    <Navigate to="/login" replace />
                  )
                }
              />
              <Route
                path="/login"
                element={
                  isAuthenticated ? (
                    <Navigate to="/admin" replace />
                  ) : (
                    <Login setIsAuthenticated={setIsAuthenticated} />
                  )
                }
              />
            </Routes>
          </div>
        </Router>
      </ProductProvider>
    </ThemeProvider>
  );
}

export default App;

