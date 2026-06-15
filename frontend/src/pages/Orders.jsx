import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { orderService } from '../services/orderService';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const statusBadge = {
  PENDING: 'warning',
  PAID: 'success',
  SHIPPED: 'info',
  DELIVERED: 'primary',
  CANCELLED: 'danger',
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const [message, setMessage] = useState(location.state?.message || '');

  useEffect(() => {
    orderService.getAll()
      .then((res) => setOrders(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container page-container">
      <h2 className="mb-4">My Orders</h2>
      <AlertMessage type="success" message={message} onClose={() => setMessage('')} />

      {orders.length === 0 ? (
        <p className="text-muted text-center">No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="card mb-3">
            <div className="card-header d-flex justify-content-between align-items-center">
              <div>
                <strong>Order #{order.id}</strong>
                <small className="text-muted ms-2">
                  {new Date(order.createdAt).toLocaleDateString()}
                </small>
              </div>
              <span className={`badge bg-${statusBadge[order.status] || 'secondary'}`}>
                {order.status}
              </span>
            </div>
            <div className="card-body">
              {order.items?.map((item, idx) => (
                <div key={idx} className="d-flex justify-content-between py-1">
                  <span>{item.productName} x {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <hr />
              <div className="d-flex justify-content-between">
                <span>Shipping: {order.shippingAddress}</span>
                <strong className="text-primary">Total: ₹{order.totalAmount?.toLocaleString()}</strong>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
