import { useCallback, useEffect, useState } from 'react'
import './App.css'
import Cart from './Components/Cart'
import Checkout from './Components/Checkout'
import ProductList from './Components/ProductList'
import Receipt from './Components/Receipt'
import { getCart } from './Services/Api'

function App() {
  const [activeTab, setActiveTab] = useState('products')
  const [cart, setCart] = useState({ items: [], total: 0, sessionId: '' })
  const [receipt, setReceipt] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const initializeCart = useCallback(async () => {
    try {
      setError('')
      const cartData = await getCart()
      setCart(cartData)
    } catch (err) {
      setError('Failed to load cart. Please refresh the page.')
      console.error('Initialize cart error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    initializeCart()
  }, [initializeCart])

  const updateCart = (newCart) => {
    setCart(newCart)
    setError('')
  }

  const handleCheckoutSuccess = (receiptData) => {
    setReceipt(receiptData)
    setActiveTab('receipt')
    setCart({ items: [], total: 0, sessionId: cart.sessionId })
  }

  const cartItemCount = cart.items.reduce((total, item) => total + item.quantity, 0)

  if (loading) {
    return (
      <div className="loading">
        <div>Loading Vibe Commerce...</div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <h1>🛍️ Vibe Commerce</h1>
            <nav className="nav">
              <button 
                className={`nav-btn ${activeTab === 'products' ? 'active' : ''}`}
                onClick={() => setActiveTab('products')}
              >
                Products
              </button>
              <button 
                className={`nav-btn ${activeTab === 'cart' ? 'active' : ''}`}
                onClick={() => setActiveTab('cart')}
              >
                Cart ({cartItemCount})
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          {error && (
            <div className="error">
              {error}
              <button onClick={initializeCart} className="btn btn-primary mt-2">
                Try Again
              </button>
            </div>
          )}

          {activeTab === 'products' && (
            <ProductList onCartUpdate={updateCart} />
          )}
          
          {activeTab === 'cart' && (
            <Cart 
              cart={cart}
              onCartUpdate={updateCart}
              onCheckout={() => setActiveTab('checkout')}
            />
          )}
          
          {activeTab === 'checkout' && (
            <Checkout 
              cart={cart}
              onCheckoutSuccess={handleCheckoutSuccess}
              onBack={() => setActiveTab('cart')}
            />
          )}
          
          {activeTab === 'receipt' && receipt && (
            <Receipt 
              receipt={receipt}
              onContinueShopping={() => {
                setReceipt(null)
                setActiveTab('products')
                initializeCart()
              }}
            />
          )}
        </div>
      </main>
    </div>
  )
}

export default App