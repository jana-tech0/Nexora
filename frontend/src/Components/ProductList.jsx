import { useEffect, useState } from 'react';
import { addToCart, getProducts, seedProducts } from '../Services/Api';

const ProductList = ({ onCartUpdate }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addingProduct, setAddingProduct] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const productsData = await getProducts();
      
      if (productsData.length === 0) {
        // Auto-seed if no products
        await seedProducts();
        const refreshedProducts = await getProducts();
        setProducts(refreshedProducts);
      } else {
        setProducts(productsData);
      }
    } catch (err) {
      setError('Failed to load products. ' + err);
      console.error('Load products error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      setAddingProduct(productId);
      setError('');
      const updatedCart = await addToCart(productId);
      onCartUpdate(updatedCart);
    } catch (err) {
      setError('Failed to add item to cart. ' + err);
      console.error('Add to cart error:', err);
    } finally {
      setAddingProduct(null);
    }
  };

  const handleSeedProducts = async () => {
    try {
      setLoading(true);
      setError('');
      await seedProducts();
      await loadProducts();
    } catch (err) {
      setError('Failed to seed products. ' + err);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div>Loading products...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Our Products</h2>
        <div className="flex gap-2">
          <button onClick={loadProducts} className="btn btn-secondary">
            Refresh
          </button>
          <button onClick={handleSeedProducts} className="btn btn-primary">
            Seed Products
          </button>
        </div>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <div className="products-grid">
        {products.map(product => (
          <div key={product._id || product.id} className="product-card">
            <img 
              src={product.image} 
              alt={product.name}
              className="product-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/150?text=Product+Image';
              }}
            />
            <h3 className="product-name">{product.name}</h3>
            <p className="product-description">{product.description}</p>
            <div className="product-price">${product.price.toFixed(2)}</div>
            <button
              onClick={() => handleAddToCart(product._id || product.id)}
              disabled={addingProduct === (product._id || product.id)}
              className="btn btn-primary w-full"
            >
              {addingProduct === (product._id || product.id) ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>

      {products.length === 0 && !loading && (
        <div className="empty-state">
          <h3>No products available</h3>
          <p>Click "Seed Products" to add sample products.</p>
          <button onClick={handleSeedProducts} className="btn btn-primary mt-4">
            Seed Products
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;