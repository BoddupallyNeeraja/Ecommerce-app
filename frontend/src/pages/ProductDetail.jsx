import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../services/productService';
import { reviewService } from '../services/reviewService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { wishlistService } from '../services/wishlistService';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [message, setMessage] = useState('');
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const fetchData = () => {
    Promise.all([
      productService.getById(id),
      reviewService.getByProduct(id),
    ])
      .then(([prodRes, revRes]) => {
        const productData = prodRes.data.data;
        setProduct(productData);
        setReviews(revRes.data.data);
        if (productData?.categoryId) {
          return productService.getAll({ categoryId: productData.categoryId })
            .then((simRes) => {
              const filteredSim = simRes.data.data
                .filter((p) => p.id !== productData.id)
                .slice(0, 4);
              setSimilarProducts(filteredSim);
            });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, [id]);

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, quantity);
      setMessage('Added to cart!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed');
    }
  };

  const handleWishlist = async () => {
    try {
      await wishlistService.add(product.id);
      setMessage('Added to wishlist!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed');
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    try {
      await reviewService.add({ productId: Number(id), ...reviewForm });
      setReviewForm({ rating: 5, comment: '' });
      fetchData();
      setMessage('Review submitted!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!product) return <p className="text-center">Product not found</p>;

  return (
    <div className="container page-container">
      <AlertMessage type="success" message={message} onClose={() => setMessage('')} />

      <div className="row">
        <div className="col-md-5">
          <img
            src={product.imageUrl || 'https://via.placeholder.com/500x400?text=No+Image'}
            className="img-fluid rounded shadow"
            alt={product.name}
          />
        </div>
        <div className="col-md-7">
          <h2>{product.name}</h2>
          <p className="text-muted">{product.categoryName}</p>
          <div className="rating-stars mb-2">
            {'★'.repeat(Math.round(product.averageRating || 0))}
            {'☆'.repeat(5 - Math.round(product.averageRating || 0))}
            <span className="text-muted ms-2">({product.reviewCount} reviews)</span>
          </div>
          <h3 className="text-primary">₹{product.price?.toLocaleString()}</h3>
          <p>{product.description}</p>
          <p className={product.stock > 0 ? 'text-success' : 'text-danger'}>
            {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
          </p>

          {isAuthenticated && product.stock > 0 && (
            <div className="d-flex gap-2 align-items-center mb-3">
              <input
                type="number"
                className="form-control w-auto"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
              <button className="btn btn-primary" onClick={handleAddToCart}>Add to Cart</button>
              <button className="btn btn-outline-danger" onClick={handleWishlist}>♥ Wishlist</button>
            </div>
          )}
        </div>
      </div>

      {similarProducts.length > 0 && (
        <div className="mt-5">
          <h4 className="mb-4">Similar Products</h4>
          <div className="row g-4">
            {similarProducts.map((simProduct) => (
              <div key={simProduct.id} className="col-sm-6 col-md-3">
                <ProductCard product={simProduct} />
              </div>
            ))}
          </div>
        </div>
      )}

      <hr className="my-5" />

      <h4>Reviews</h4>
      {isAuthenticated && (
        <form onSubmit={handleReview} className="card mb-4">
          <div className="card-body">
            <div className="mb-2">
              <label className="form-label">Rating</label>
              <select className="form-select w-auto" value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}>
                {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
              </select>
            </div>
            <textarea
              className="form-control mb-2"
              rows="3"
              placeholder="Write your review..."
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
            />
            <button type="submit" className="btn btn-primary btn-sm">Submit Review</button>
          </div>
        </form>
      )}

      {reviews.length === 0 ? (
        <p className="text-muted">No reviews yet.</p>
      ) : (
        reviews.map((review) => (
          <div key={review.id} className="card mb-2">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <strong>{review.userName}</strong>
                <span className="rating-stars">{'★'.repeat(review.rating)}</span>
              </div>
              <p className="mb-0 mt-1">{review.comment}</p>
              <small className="text-muted">{new Date(review.createdAt).toLocaleDateString()}</small>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ProductDetail;
