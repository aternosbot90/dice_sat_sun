export default function About() {
  return (
    <div className="min-h-screen bg-secondary py-12 px-4">
      <div className="container" style={{ maxWidth: '56rem' }}>
        <h1>About ThreadTrove</h1>
        
        <div className="card p-8 mb-8">
          <h2>Our Story</h2>
          <p className="text-gray-600 mb-4">
            ThreadTrove was founded in 2020 with a simple mission: to provide high-quality, stylish clothing that makes everyone feel confident and comfortable. What started as a small passion project has grown into a trusted destination for fashion-forward individuals worldwide.
          </p>
          <p className="text-gray-600 mb-4">
            We believe that great clothing tells a story. Every piece in our collection is carefully curated to ensure it meets our strict standards for quality, design, and sustainability. We work with talented designers and ethical manufacturers to bring you the best products.
          </p>
        </div>

        <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '2rem' }}>
          <div className="card p-6" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>👥</div>
            <h3>50K+ Customers</h3>
            <p className="text-gray-600">Trusted by thousands of happy customers worldwide</p>
          </div>
          <div className="card p-6" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🏆</div>
            <h3>Award Winning</h3>
            <p className="text-gray-600">Recognized for excellence in design and customer service</p>
          </div>
          <div className="card p-6" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🌍</div>
            <h3>Global Reach</h3>
            <p className="text-gray-600">Shipping to over 100 countries worldwide</p>
          </div>
        </div>

        <div className="card p-8">
          <h2>Our Values</h2>
          <ul className="list-none">
            <li style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <span style={{ color: '#e74c3c', fontWeight: '700', marginRight: '0.75rem' }}>✓</span>
              <div>
                <h4>Quality First</h4>
                <p className="text-gray-600">Every product is inspected to ensure the highest quality standards</p>
              </div>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <span style={{ color: '#e74c3c', fontWeight: '700', marginRight: '0.75rem' }}>✓</span>
              <div>
                <h4>Sustainability</h4>
                <p className="text-gray-600">We're committed to eco-friendly practices and ethical sourcing</p>
              </div>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <span style={{ color: '#e74c3c', fontWeight: '700', marginRight: '0.75rem' }}>✓</span>
              <div>
                <h4>Customer Service</h4>
                <p className="text-gray-600">Your satisfaction is our top priority</p>
              </div>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start' }}>
              <span style={{ color: '#e74c3c', fontWeight: '700', marginRight: '0.75rem' }}>✓</span>
              <div>
                <h4>Innovation</h4>
                <p className="text-gray-600">Constantly exploring new designs and technologies</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
