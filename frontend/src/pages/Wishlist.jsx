import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { wishlistService } from '../services/wishlistService';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Wishlist = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = () => {
    wishlistService.getAll()
      .then((res) => setProducts(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchWishlist(); }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container page-container">
      <h2 className="mb-4">My Wishlist</h2>
      {products.length === 0 ? (
        <div className="text-center">
          <p className="text-muted">Your wishlist is empty.</p>
          <Link to="/products" className="btn btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div key={product.id} className="col-sm-6 col-md-4 col-lg-3">
              <ProductCard product={product} onWishlistToggle={fetchWishlist} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
