import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Link, useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();
  const [isOrdered, setIsOrdered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd send this to an API
    setIsOrdered(true);
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 3000);
  };

  if (isOrdered) {
    return (
      <div className="order-success">
        <div className="success-card">
          <span className="success-icon">🎉</span>
          <h2>Order Confirmed!</h2>
          <p>Thank you for your purchase. We've sent a confirmation email.</p>
          <p>Redirecting you back to the store...</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your Bag is Empty</h2>
        <Link to="/" className="shop-now-btn">Back to Store</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <div className="checkout-container">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <section>
            <h3>Shipping Information</h3>
            <div className="form-group">
              <input type="text" placeholder="Full Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Email Address" required />
            </div>
            <div className="form-group">
              <input type="text" placeholder="Address" required />
            </div>
            <div className="form-row">
              <input type="text" placeholder="City" required />
              <input type="text" placeholder="Zip Code" required />
            </div>
          </section>

          <section>
            <h3>Payment</h3>
            <div className="form-group">
              <input type="text" placeholder="Card Number" required />
            </div>
            <div className="form-row">
              <input type="text" placeholder="Expiry (MM/YY)" required />
              <input type="text" placeholder="CVC" required />
            </div>
          </section>

          <button type="submit" className="place-order-btn">
            Place Order (${cartTotal.toFixed(2)})
          </button>
        </form>

        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cart.map(item => (
              <div key={item.id} className="summary-item">
                <span>{item.title} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-total-final">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
