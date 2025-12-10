import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-secondary py-12 px-4">
      <div className="container" style={{ maxWidth: '56rem' }}>
        <h1>Contact Us</h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          {/* Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card p-6">
              <h3>📍 Address</h3>
              <p className="text-gray-600">
                ThreadTrove Headquarters<br/>
                123 Fashion Street<br/>
                New York, NY 10001<br/>
                United States
              </p>
            </div>

            <div className="card p-6">
              <h3>📞 Phone</h3>
              <p className="text-gray-600">
                +1 (555) 123-4567<br/>
                Mon - Fri: 9AM - 6PM EST<br/>
                Sat - Sun: 10AM - 4PM EST
              </p>
            </div>

            <div className="card p-6">
              <h3>✉️ Email</h3>
              <p className="text-gray-600">
                support@threadtrove.com<br/>
                sales@threadtrove.com<br/>
                careers@threadtrove.com
              </p>
            </div>

            <div className="card p-6">
              <h3>🔗 Follow Us</h3>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a href="#" style={{ color: '#2c3e50', fontSize: '1.5rem' }}>f</a>
                <a href="#" style={{ color: '#2c3e50', fontSize: '1.5rem' }}>𝕏</a>
                <a href="#" style={{ color: '#2c3e50', fontSize: '1.5rem' }}>📷</a>
                <a href="#" style={{ color: '#2c3e50', fontSize: '1.5rem' }}>▶️</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Subject"
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-accent"
                style={{ width: '100%' }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
