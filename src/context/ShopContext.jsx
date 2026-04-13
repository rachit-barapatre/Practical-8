import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const MOCK_PRODUCTS = [
  {
    id: 1,
    title: "Aura Premium Wireless Headphones",
    price: 299.99,
    description: "Experience crystal-clear sound with our flagship wireless headphones featuring active noise cancellation.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    rating: { rate: 4.8, count: 120 }
  },
  {
    id: 2,
    title: "Minimalist Leather Backpack",
    price: 89.00,
    description: "A sleek, weather-resistant leather backpack designed for the modern professional.",
    category: "accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    rating: { rate: 4.5, count: 85 }
  },
  {
    id: 3,
    title: "Smart Ergonomic Desk Lamp",
    price: 45.50,
    description: "Adjustable brightness and color temperature to reduce eye strain during long working hours.",
    category: "home",
    image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=800&q=80",
    rating: { rate: 4.2, count: 210 }
  },
  {
    id: 4,
    title: "Professional Mechanical Keyboard",
    price: 159.99,
    description: "High-performance mechanical switches with customizable RGB lighting for gaming and typing.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80",
    rating: { rate: 4.9, count: 65 }
  },
  {
    id: 5,
    title: "Ultra-wide 34-inch Monitor",
    price: 499.00,
    description: "Immersive curved display perfect for productivity and gaming.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    rating: { rate: 4.7, count: 45 }
  },
  {
    id: 6,
    title: "Sustainable Wood Coffee Table",
    price: 220.00,
    description: "Handcrafted from reclaimed oak, adding a natural touch to your living room.",
    category: "home",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80",
    rating: { rate: 4.6, count: 28 }
  },
  {
    id: 7,
    title: "Luxe Cotton Bathrobe",
    price: 75.00,
    description: "Ultra-soft and absorbent cotton robe for ultimate comfort.",
    category: "apparel",
    image: "https://images.unsplash.com/photo-1616489953149-880946228302?w=800&q=80",
    rating: { rate: 4.4, count: 92 }
  },
  {
    id: 8,
    title: "Compact Espresso Machine",
    price: 129.99,
    description: "Brew café-quality espresso at home with this space-saving machine.",
    category: "home",
    image: "https://images.unsplash.com/photo-1510511459019-5dee9954889c?w=800&q=80",
    rating: { rate: 4.3, count: 56 }
  }
];

const ShopContext = createContext();

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
      } catch (err) {
        console.warn('API fetch failed, using internal products:', err.message);
        setProducts(MOCK_PRODUCTS);
        setError(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const value = {
    products,
    cart,
    loading,
    error,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};
