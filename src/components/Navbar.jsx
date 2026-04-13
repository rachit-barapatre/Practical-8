import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Navbar = () => {
  const { cartCount } = useShop();

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">
          Practical 7
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Products</Link>
          <Link to="/cart" className="nav-link cart-link">
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
