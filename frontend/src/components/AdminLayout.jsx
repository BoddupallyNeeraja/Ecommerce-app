import { Link, Outlet, useLocation } from 'react-router-dom';

const adminLinks = [
  { path: '/admin', label: 'Dashboard' },
  { path: '/admin/products', label: 'Products' },
  { path: '/admin/categories', label: 'Categories' },
  { path: '/admin/orders', label: 'Orders' },
  { path: '/admin/users', label: 'Users' },
];

const AdminLayout = () => {
  const location = useLocation();

  return (
    <div className="container page-container">
      <div className="row">
        <div className="col-md-3">
          <div className="card">
            <div className="card-header bg-dark text-white">Admin Panel</div>
            <div className="list-group list-group-flush">
              {adminLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`list-group-item list-group-item-action ${
                    location.pathname === link.path ? 'active' : ''
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="col-md-9">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
