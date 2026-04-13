import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductList = () => {
  const { products, loading, error, addToCart } = useShop();

  if (loading) return <div className="loading">Loading products...</div>;
  
  return (
    <div className="product-page">
      {error && <div className="error-banner">{error}</div>}
      <header className="page-header">
        <h1>Discover Collection</h1>
        <p>Premium products curated for you.</p>
      </header>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <Link to={`/product/${product.id}`} className="product-image-link">
              <div className="product-image">
                <img src={product.image} alt={product.title} />
              </div>
            </Link>
            <div className="product-info">
              <span className="category">{product.category}</span>
              <Link to={`/product/${product.id}`} className="product-title-link">
                <h3 title={product.title}>{product.title}</h3>
              </Link>
              <div className="product-footer">
                <span className="price">${product.price.toFixed(2)}</span>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
