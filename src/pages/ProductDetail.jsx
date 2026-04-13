import { useParams, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useState, useEffect } from 'react';
import axios from 'axios';

const ProductDetail = () => {
  const { id } = useParams();
  const { products, addToCart } = useShop();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        // Fallback: search in global products list (mock data)
        const found = products?.find(p => p.id === parseInt(id));
        if (found) {
          setProduct(found);
        } else {
          setError('Product not found in store or demo data');
        }
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id, products]);

  if (loading) return <div className="loading">Loading details...</div>;
  if (error) return <div className="error-banner">{error}</div>;
  if (!product) return <div className="error-banner">Product not found</div>;

  return (
    <div className="product-detail-page">
      <Link to="/" className="back-link">← Back to store</Link>
      <div className="detail-container">
        <div className="detail-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-info">
          <span className="category-tag">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="rating">
            <span className="stars">⭐ {product.rating?.rate || 'N/A'}</span>
            <span className="reviews">({product.rating?.count || 0} reviews)</span>
          </div>
          <p className="description">{product.description}</p>
          <div className="detail-footer">
            <span className="detail-price">${product.price?.toFixed(2)}</span>
            <button 
              className="add-to-cart-big"
              onClick={() => addToCart(product)}
            >
              Add to Shopping Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
