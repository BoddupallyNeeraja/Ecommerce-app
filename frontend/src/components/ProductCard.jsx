import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { wishlistService } from '../services/wishlistService';
import { useState } from 'react';

const ProductCard = ({ product, onWishlistToggle }) => {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      await addToCart(product.id, 1);
      setMessage('Added!');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed');
    } finally {
      setLoading(false);
    }
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return;
    try {
      await wishlistService.add(product.id);
      onWishlistToggle?.();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add to wishlist');
    }
  };

  return (
    <div className="card product-card h-100">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.imageUrl || 'https://via.placeholder.com/300x200?text=No+Image'}
          className="card-img-top"
          alt={product.name}
        />
      </Link>
      <div className="card-body d-flex flex-column">
        <Link to={`/products/${product.id}`} className="text-decoration-none text-dark">
          <h6 className="card-title">{product.name}</h6>
        </Link>
        <p className="text-muted small mb-1">{product.categoryName}</p>
        <div className="rating-stars small mb-2">
          {'★'.repeat(Math.round(product.averageRating || 0))}
          {'☆'.repeat(5 - Math.round(product.averageRating || 0))}
          <span className="text-muted ms-1">({product.reviewCount || 0})</span>
        </div>
        <p className="fw-bold text-primary mb-2">₹{product.price?.toLocaleString()}</p>
        <div className="mt-auto d-flex gap-2">
          <button
            className="btn btn-primary btn-sm flex-grow-1"
            onClick={handleAddToCart}
            disabled={!isAuthenticated || loading || product.stock === 0}
          >
            {product.stock === 0 ? 'Out of Stock' : message || 'Add to Cart'}
          </button>
          {isAuthenticated && (
            <button className="btn btn-outline-danger btn-sm" onClick={handleWishlist} title="Add to Wishlist">
              ♥
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
