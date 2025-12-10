import { useState } from 'react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

export default function Shop() {
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('name')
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

  const categories = ['all', 't-shirts', 'jeans', 'hoodies', 'dresses', 'jackets', 'shoes', 'shorts', 'sweaters']
  
  let filtered = filter === 'all' ? products : products.filter(p => p.category === filter)
  
  if (sortBy === 'price-low') {
    filtered = [...filtered].sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
  } else if (sortBy === 'price-high') {
    filtered = [...filtered].sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
  } else {
    filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title))
  }

  return (
    <div className="min-h-screen bg-secondary py-8 px-4">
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
      <div className="container">
        <h1>Our Shop</h1>
        <p className="text-gray-600 mb-8">Discover our complete collection of premium clothing</p>

        {/* Filters and Sort */}
        <div className="filter-section">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div>
              <label className="font-bold mb-3 block" style={{ color: '#2c3e50' }}>Category</label>
              <div className="filter-buttons">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`filter-btn ${filter === cat ? 'active' : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="font-bold mb-3 block" style={{ color: '#2c3e50' }}>Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
                style={{ width: '100%' }}
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filtered.length > 0 ? (
          <>
            <div className="products-grid">
              {filtered.map(product => (
                <div 
                  key={product.id} 
                  className="card product-card"
                >
                  <div style={{ position: 'relative', height: '12rem', backgroundColor: '#e0e0e0', overflow: 'hidden' }}>
                    <img 
                      src={imageErrors[product.id] ? product.fallback : product.image} 
                      alt={product.title}
                      className="card-img"
                    />
                    <div style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', backgroundColor: '#e74c3c', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: '700' }}>
                      Sale
                    </div>
                  </div>
                  <div className="card-body">
                    <p style={{ fontSize: '0.75rem', color: '#7f8c8d', textTransform: 'uppercase', fontWeight: '600', marginBottom: '0.25rem' }}>{product.category}</p>
                    <h3 className="card-title line-clamp-2">{product.title}</h3>
                    <p className="card-description line-clamp-2">{product.description}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <p className="card-price">${product.price}</p>
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        {[...Array(5)].map((_, i) => (
                          <span key={i} style={{ color: '#facc15' }}>★</span>
                        ))}
                      </div>
                    </div>
                    <button 
                      className="btn btn-primary" 
                      style={{ width: '100%' }}
                      onClick={() => handleAddToCart(product)}
                    >
                      + Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center mt-8 text-gray-600">
              Showing {filtered.length} products
            </p>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
            <p className="text-xl text-gray-600">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}
