import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import { paymentService } from '../services/paymentService';
import { authService } from '../services/authService';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const Checkout = () => {
  const { cart, fetchCart } = useCart();
  const { user, updateUser } = useAuth();
  const [address, setAddress] = useState(user?.address || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!cart?.items?.length) {
      setError('Cart is empty');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const orderRes = await orderService.create({ shippingAddress: address });
      const order = orderRes.data.data;

      const paymentRes = await paymentService.createPayment(order.id);
      const paymentData = paymentRes.data.data;

      const options = {
        key: paymentData.keyId,
        amount: paymentData.amount * 100,
        currency: paymentData.currency,
        name: 'ShopHub',
        description: `Order #${order.id}`,
        order_id: paymentData.razorpayOrderId,
        handler: async (response) => {
          try {
            await paymentService.verifyPayment({
              orderId: order.id,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            await fetchCart();
            navigate('/orders', { state: { message: 'Payment successful!' } });
          } catch (err) {
            setError(err.response?.data?.message || 'Payment verification failed');
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        theme: { color: '#2563eb' },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', () => setError('Payment failed. Please try again.'));
      rzp.open();
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  const saveAddress = async () => {
    try {
      const res = await authService.updateProfile({ address });
      updateUser(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!cart) return <LoadingSpinner />;

  return (
    <div className="container page-container">
      <h2 className="mb-4">Checkout</h2>
      <AlertMessage message={error} onClose={() => setError('')} />

      <div className="row">
        <div className="col-lg-7">
          <div className="card mb-4">
            <div className="card-body">
              <h5>Shipping Address</h5>
              <textarea
                className="form-control"
                rows="3"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                placeholder="Enter your shipping address"
              />
              <button type="button" className="btn btn-outline-secondary btn-sm mt-2" onClick={saveAddress}>
                Save Address
              </button>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h5>Order Items</h5>
              {cart.items?.map((item) => (
                <div key={item.id} className="d-flex justify-content-between py-2 border-bottom">
                  <span>{item.productName} x {item.quantity}</span>
                  <span>₹{item.subtotal?.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card">
            <div className="card-body">
              <h5>Payment Summary</h5>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total</strong>
                <strong className="text-primary fs-4">₹{cart.totalAmount?.toLocaleString()}</strong>
              </div>
              <button
                className="btn btn-primary w-100 btn-lg"
                onClick={handlePayment}
                disabled={loading || !address}
              >
                {loading ? 'Processing...' : 'Pay with Razorpay'}
              </button>
              <p className="text-muted small mt-2 text-center">
                Secure payment powered by Razorpay (Test Mode)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
