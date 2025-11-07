import { useState } from 'react';
import { removeFromCart, updateCartItem } from '../Services/Api';

const Cart = ({ cart, onCartUpdate, onCheckout }) => {
  const [updatingItem, setUpdatingItem] = useState(null);
  const [error, setError] = useState('');

  const handleRemoveItem = async (productId) => {
    try {
      setError('');
      const updatedCart = await removeFromCart(productId);
      onCartUpdate(updatedCart);
    } catch (err) {
      setError('Failed to remove item. ' + err);
      console.error('Remove item error:', err);
    }
  };

  const handleUpdateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      setUpdatingItem(productId);
      setError('');
      const updatedCart = await updateCartItem(productId, newQuantity);
      onCartUpdate(updatedCart);
    } catch (err) {
      setError('Failed to update quantity. ' + err);
      console.error('Update quantity error:', err);
    } finally {
      setUpdatingItem(null);
    }
  };

  const handleIncrement = (productId, currentQuantity) => {
    handleUpdateQuantity(productId, currentQuantity + 1);
  };

  const handleDecrement = (productId, currentQuantity) => {
    if (currentQuantity > 1) {
      handleUpdateQuantity(productId, currentQuantity - 1);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="empty-state">
        <h3>Your cart is empty</h3>
        <p>Add some products to get started!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

      {error && (
        <div className="error mb-4">
          {error}
        </div>
      )}

      <div className="card">
        {cart.items.map(item => (
          <div key={item.productId} className="cart-item">
            <div className="cart-item-info">
              <h4 className="font-bold">{item.name}</h4>
              <div className="cart-item-price">
                ${item.price.toFixed(2)} each
              </div>
            </div>
            
            <div className="cart-item-controls">
              <div className="quantity-controls">
                <button
                  onClick={() => handleDecrement(item.productId, item.quantity)}
                  disabled={updatingItem === item.productId || item.quantity <= 1}
                  className="quantity-btn"
                >
                  -
                </button>
                <span className="quantity-display">
                  {updatingItem === item.productId ? '...' : item.quantity}
                </span>
                <button
                  onClick={() => handleIncrement(item.productId, item.quantity)}
                  disabled={updatingItem === item.productId}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
              
              <div className="text-lg font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              
              <button
                onClick={() => handleRemoveItem(item.productId)}
                disabled={updatingItem === item.productId}
                className="btn btn-danger"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl">Total:</h3>
          <span className="text-2xl font-bold">${cart.total.toFixed(2)}</span>
        </div>
        <button
          onClick={onCheckout}
          className="btn btn-primary w-full"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;