import { products } from '../data/products'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Home({ setCurrentPage }) {
  const [imageErrors, setImageErrors] = useState({})
  const { addToCart } = useCart()
  const [showNotification, setShowNotification] = useState(false)
  const [notificationText, setNotificationText] = useState('')

  const handleImageError = (productId) => {
    setImageErrors(prev => ({
      ...prev,
      [productId]: true
    }))
  }

  const handleAddToCart = (product) => {
    addToCart(product)
    setNotificationText(`${product.title} added to cart!`)
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 2000)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Notification */}
      {showNotification && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '20px',
          backgroundColor: '#27ae60',
          color: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '0.5rem',
          zIndex: '100',
          animation: 'slideIn 0.3s ease-out'
        }}>
          ✓ {notificationText}
        </div>
      )}
      {/* Hero Section */}
      <div className="hero">
        <div className="container">
          <h1>Welcome to ThreadTrove</h1>
          <p>Premium clothing for the modern individual. Quality meets style in every stitch.</p>
          <button 
            onClick={() => setCurrentPage('shop')}
            className="btn btn-accent"
            style={{ fontSize: '1.125rem', padding: '0.75rem 2rem' }}
          >
            Shop Now
          </button>
        </div>
      </div>

      {/* Featured Products */}
      <div className="flex-1 bg-secondary py-12 px-4">
        <div className="container">
          <h2>Featured Products</h2>
          <p className="text-gray-600 mb-8">Check out our latest collection</p>
          
          <div className="products-grid">
            {products.slice(0, 4).map(product => (
              <div key={product.id} className="card product-card">
                <div style={{ width: '100%', height: '12rem', backgroundColor: '#e0e0e0', overflow: 'hidden' }}>
                  <img 
                    src={imageErrors[product.id] ? product.fallback : product.image} 
                    alt={product.title}
                    className="card-img"
                  />
                </div>
                <div className="card-body">
                  <h3 className="card-title">{product.title}</h3>
                  <p className="card-description">{product.description}</p>
                  <p className="card-price">${product.price}</p>
                  <button 
                    className="btn btn-primary" 
                    style={{ width: '100%' }}
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-12 px-4">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Why Choose ThreadTrove?</h2>
          <div className="features">
            <div style={{ textAlign: 'center' }}>
              <div className="feature-item">🚚</div>
              <h3>Fast Shipping</h3>
              <p className="text-gray-600">Free shipping on orders over $50</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="feature-item">🔒</div>
              <h3>Secure Payment</h3>
              <p className="text-gray-600">100% secure transactions</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="feature-item">💯</div>
              <h3>Quality Guaranteed</h3>
              <p className="text-gray-600">Premium quality clothing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
