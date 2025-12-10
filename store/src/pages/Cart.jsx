import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cartItems = [], removeFromCart, updateQuantity, getTotalPrice } = useCart()

  const subtotal = getTotalPrice()
  const shipping = subtotal > 50 ? 0 : 10
  const tax = subtotal * 0.1
  const total = subtotal + shipping + tax

  console.log('Cart items:', cartItems)
  console.log('Subtotal:', subtotal)

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-secondary py-8 px-4">
        <div className="container">
          <h1>Shopping Cart</h1>
          <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', marginTop: '2rem' }}>
            <p className="text-2xl text-gray-600 mb-4">Your cart is empty</p>
            <button className="btn btn-accent">
             <a href="#">Start Shopping</a>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary py-8 px-4">
      <div className="container">
        <h1>Shopping Cart</h1>

        <div style={{ marginTop: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
            {cartItems.map((item) => (
              <div key={item.id} className="card" style={{ display: 'flex', gap: '1rem', padding: '1.5rem' }}>
                <img
                  src={item.fallback || 'https://via.placeholder.com/100x100/2c3e50/ffffff'}
                  alt={item.title}
                  style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '0.5rem' }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '0.5rem', color: '#2c3e50' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: '#666', marginBottom: '0.75rem' }}>
                    ${typeof item.price === 'string' ? parseFloat(item.price).toFixed(2) : item.price.toFixed(2)}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      style={{ backgroundColor: '#e0e0e0', padding: '0.25rem 0.75rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer', fontWeight: '600' }}>
                      -
                    </button>
                    <span style={{ minWidth: '2rem', textAlign: 'center', fontWeight: '600' }}>
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      style={{ backgroundColor: '#e0e0e0', padding: '0.25rem 0.75rem', borderRadius: '0.25rem', border: 'none', cursor: 'pointer', fontWeight: '600' }}>
                      +
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '1.25rem', fontWeight: '700', color: '#e74c3c', marginBottom: '0.5rem' }}>
                    ${(
                      (typeof item.price === 'string' ? parseFloat(item.price) : item.price) * 
                      item.quantity
                    ).toFixed(2)}
                  </p>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    style={{ color: '#ef4444', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer' }}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="card" style={{ padding: '1.5rem', maxWidth: '400px', marginLeft: 'auto' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem', color: '#2c3e50' }}>
              Order Summary
            </h3>
            
            <div style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '2px solid #bdc3c7' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ color: '#666' }}>Subtotal</span>
                <span style={{ color: '#666' }}>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ color: '#666' }}>Shipping</span>
                <span style={{ color: '#666' }}>${shipping.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666' }}>Tax (10%)</span>
                <span style={{ color: '#666' }}>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem', color: '#2c3e50' }}>
              <span>Total</span>
              <span style={{ color: '#e74c3c' }}>${total.toFixed(2)}</span>
            </div>

            <button style={{ width: '100%', padding: '0.75rem', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '0.5rem', fontWeight: '700', marginBottom: '0.75rem', cursor: 'pointer' }}>
              Proceed to Checkout
            </button>
            
            <button style={{ width: '100%', padding: '0.75rem', backgroundColor: 'white', color: '#2c3e50', border: '2px solid #2c3e50', borderRadius: '0.5rem', fontWeight: '700', cursor: 'pointer' }}>
              Continue Shopping
            </button>

            <p style={{ fontSize: '0.75rem', color: '#7f8c8d', textAlign: 'center', marginTop: '1rem' }}>
              {subtotal > 50 ? '✓ Free shipping applied!' : 'Free shipping on orders over $50!'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
