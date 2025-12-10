import { useState } from 'react'
import './App.css'
import './Components/navbar.jsx'
import './Components/product-card.jsx'
import './Components/footer.jsx'

import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import { useCart } from './context/CartContext'

const App = () => {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />
      case 'shop':
        return <Shop />
      case 'about':
        return <About />
      case 'contact':
        return <Contact />
      case 'cart':
        return <Cart />
      default:
        return <Home setCurrentPage={setCurrentPage} />
    }
  }

  return (
    <>
      <NavbarWithNav setCurrentPage={setCurrentPage} currentPage={currentPage} />
      {renderPage()}
      <FooterComponent />
    </>
  )
}

// Custom Navbar with navigation
function NavbarWithNav({ setCurrentPage, currentPage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { getTotalItems } = useCart()
  const cartCount = getTotalItems()

  return (
    <nav>
      <div className="container nav-container">
        <div className="nav-logo" onClick={() => setCurrentPage('home')}>
          ThreadTrove
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Navigation */}
        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {[
            { name: 'Home', page: 'home' },
            { name: 'Shop', page: 'shop' },
            { name: 'About', page: 'about' },
            { name: 'Contact', page: 'contact' }
          ].map(item => (
            <button
              key={item.page}
              onClick={() => {
                setCurrentPage(item.page)
                setMenuOpen(false)
              }}
              className={`nav-link ${currentPage === item.page ? 'active' : ''}`}
            >
              {item.name}
            </button>
          ))}
          <button
            onClick={() => {
              setCurrentPage('cart')
              setMenuOpen(false)
            }}
            className="nav-cart"
            style={{ position: 'relative' }}
          >
            🛒 Cart
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                backgroundColor: '#e74c3c',
                color: 'white',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '0.75rem',
                fontWeight: '700'
              }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  )
}

// Footer Component
function FooterComponent() {
  return (
    <footer>
      <div className="container footer-container">
        <div>
          <h4 className="footer-heading">ThreadTrove</h4>
          <p className="text-gray-400">
            Premium clothing for the modern individual. Quality meets style in every stitch.
          </p>
        </div>
        <div>
          <h4 className="footer-heading">Shop</h4>
          <ul className="list-none">
            <li><a href="#" className="footer-link">All Products</a></li>
            <li><a href="#" className="footer-link">New Arrivals</a></li>
            <li><a href="#" className="footer-link">Best Sellers</a></li>
            <li><a href="#" className="footer-link">Sale</a></li>
          </ul>
        </div>
        <div>
          <h4 className="footer-heading">Help</h4>
          <ul className="list-none">
            <li><a href="#" className="footer-link">Contact Us</a></li>
            <li><a href="#" className="footer-link">Shipping Policy</a></li>
            <li><a href="#" className="footer-link">Returns</a></li>
            <li><a href="#" className="footer-link">Size Guide</a></li>
          </ul>
        </div>
        <div>
          <h4 className="footer-heading">Follow Us</h4>
          <div className="footer-social">
            <a href="#" className="text-gray-400">f</a>
            <a href="#" className="text-gray-400">𝕏</a>
            <a href="#" className="text-gray-400">📷</a>
            <a href="#" className="text-gray-400">▶️</a>
          </div>
        </div>
      </div>
      <div className="footer-copyright">
        <p>&copy; 2024 ThreadTrove. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default App