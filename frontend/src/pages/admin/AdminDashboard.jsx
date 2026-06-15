import { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import LoadingSpinner from '../../components/LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getDashboard()
      .then((res) => setStats(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const cards = [
    { label: 'Total Users', value: stats?.totalUsers, color: 'primary' },
    { label: 'Total Products', value: stats?.totalProducts, color: 'success' },
    { label: 'Total Orders', value: stats?.totalOrders, color: 'info' },
    { label: 'Pending Orders', value: stats?.pendingOrders, color: 'warning' },
    { label: 'Paid Orders', value: stats?.paidOrders, color: 'success' },
    { label: 'Total Revenue', value: `₹${stats?.totalRevenue?.toLocaleString()}`, color: 'dark' },
  ];

  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
      <div className="row g-4">
        {cards.map((card) => (
          <div key={card.label} className="col-sm-6 col-md-4">
            <div className={`card stat-card border-${card.color}`}>
              <div className="card-body text-center">
                <h6 className="text-muted">{card.label}</h6>
                <h3 className={`text-${card.color}`}>{card.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
