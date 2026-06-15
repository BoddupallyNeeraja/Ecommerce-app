import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';

const Cart = () => {
  const { cart, loading, fetchCart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => { fetchCart(); }, [fetchCart]);

  if (loading) return <LoadingSpinner />;

  if (!cart?.items?.length) {
    return (
      <div className="container page-container text-center">
        <h3>Your cart is empty</h3>
        <Link to="/products" className="btn btn-primary mt-3">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container page-container">
      <h2 className="mb-4">Shopping Cart</h2>
      <div className="row">
        <div className="col-lg-8">
          {cart.items.map((item) => (
            <div key={item.id} className="card mb-3">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-2">
                    <img src={item.imageUrl || 'https://via.placeholder.com/80'} className="img-fluid rounded" alt="" />
                  </div>
                  <div className="col-4">
                    <h6>{item.productName}</h6>
                    <p className="text-primary mb-0">₹{item.price?.toLocaleString()}</p>
                  </div>
                  <div className="col-3">
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                    />
                  </div>
                  <div className="col-2 text-end">
                    <strong>₹{item.subtotal?.toLocaleString()}</strong>
                  </div>
                  <div className="col-1">
                    <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item.id)}>×</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="col-lg-4">
          <div className="card">
            <div className="card-body">
              <h5>Order Summary</h5>
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span>Items ({cart.totalItems})</span>
                <span>₹{cart.totalAmount?.toLocaleString()}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total</strong>
                <strong className="text-primary">₹{cart.totalAmount?.toLocaleString()}</strong>
              </div>
              <button className="btn btn-primary w-100" onClick={() => navigate('/checkout')}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
