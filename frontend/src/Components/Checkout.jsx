import { useState } from 'react';
import { checkout } from '../Services/Api';

const Checkout = ({ cart, onCheckoutSuccess, onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      setError('Please enter your name');
      return;
    }

    if (!formData.email.trim()) {
      setError('Please enter your email');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const receipt = await checkout(formData);
      onCheckoutSuccess(receipt);
    } catch (err) {
      setError('Checkout failed. ' + err);
      console.error('Checkout error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={onBack}
          className="btn btn-secondary"
          disabled={loading}
        >
          ← Back to Cart
        </button>
        <h2 className="text-2xl font-bold">Checkout</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Order Summary */}
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Order Summary</h3>
          {cart.items.map(item => (
            <div key={item.productId} className="flex justify-between items-center py-3 border-b">
              <div className="flex-1">
                <div className="font-semibold">{item.name}</div>
                <div className="text-sm text-gray-600">
                  ${item.price.toFixed(2)} × {item.quantity}
                </div>
              </div>
              <div className="font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
          <div className="flex justify-between items-center font-bold text-lg mt-4 pt-4 border-t">
            <span>Total:</span>
            <span>${cart.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Checkout Form */}
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Shipping Information</h3>
          
          {error && (
            <div className="error mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Shipping Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Enter your address"
                disabled={loading}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Enter your city"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="zipCode">ZIP Code</label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  placeholder="ZIP Code"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                type="button"
                onClick={onBack}
                className="btn btn-secondary flex-1"
                disabled={loading}
              >
                Back to Cart
              </button>
              <button
                type="submit"
                className="btn btn-primary flex-1"
                disabled={loading || cart.items.length === 0}
              >
                {loading ? 'Processing...' : `Pay $${cart.total.toFixed(2)}`}
              </button>
            </div>

            <p className="text-sm text-gray-600 mt-4 text-center">
              * This is a mock checkout. No real payment will be processed.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;