import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getAll()
      .then((res) => setProducts(res.data.data.slice(0, 8)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero-section text-center">
        <div className="container">
          <h1 className="display-4 fw-bold">Welcome to ShopHub</h1>
          <p className="lead mb-4">Discover amazing products at unbeatable prices</p>
          <Link to="/products" className="btn btn-light btn-lg">Shop Now</Link>
        </div>
      </section>

      <div className="container page-container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Featured Products</h2>
          <Link to="/products" className="btn btn-outline-primary">View All</Link>
        </div>
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="row g-4">
            {products.map((product) => (
              <div key={product.id} className="col-sm-6 col-md-4 col-lg-3">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
