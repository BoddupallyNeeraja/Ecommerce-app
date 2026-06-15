import { useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { orderService } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';

const UserDashboard = () => {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState({ name: '', phone: '', address: '' });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([authService.getProfile(), orderService.getAll()])
      .then(([profileRes, ordersRes]) => {
        const p = profileRes.data.data;
        setProfile({ name: p.name, phone: p.phone || '', address: p.address || '' });
        setOrders(ordersRes.data.data.slice(0, 5));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await authService.updateProfile(profile);
      updateUser(res.data.data);
      setMessage('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container page-container">
      <h2 className="mb-4">My Dashboard</h2>
      <AlertMessage type="success" message={message} onClose={() => setMessage('')} />
      <AlertMessage message={error} onClose={() => setError('')} />

      <div className="row">
        <div className="col-lg-5">
          <div className="card mb-4">
            <div className="card-body">
              <h5>Profile</h5>
              <p className="text-muted small">Email: {user?.email} | Role: {user?.role}</p>
              <form onSubmit={handleUpdate}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-control" value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-control" value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <textarea className="form-control" rows="2" value={profile.address}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-primary">Update Profile</button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card">
            <div className="card-body">
              <h5>Recent Orders</h5>
              {orders.length === 0 ? (
                <p className="text-muted">No orders yet.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td>#{order.id}</td>
                          <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td>₹{order.totalAmount?.toLocaleString()}</td>
                          <td><span className="badge bg-secondary">{order.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
