class ProductCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const title = this.getAttribute('title') || 'Product Name';
    const price = this.getAttribute('price') || '0.00';
    const image = this.getAttribute('image') || 'http://static.photos/fashion/640x360';
    const id = this.getAttribute('id') || '';

    this.shadowRoot.innerHTML = `
      <style>
        .product-card {
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }
        .product-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }
        .product-info {
          padding: 1rem;
        }
        .product-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #333;
        }
        .product-price {
          font-size: 1.1rem;
          font-weight: 700;
          color: #e74c3c;
          margin-bottom: 1rem;
        }
        .product-actions {
          display: flex;
          justify-content: space-between;
        }
        .add-to-cart {
          background-color: #2c3e50;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 5px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        .add-to-cart:hover {
          background-color: #1a252f;
        }
        .wishlist-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #bdc3c7;
          transition: color 0.3s ease;
        }
        .wishlist-btn:hover {
          color: #e74c3c;
        }
      </style>
      <div class="product-card">
        <img src="${image}" alt="${title}" class="product-image">
        <div class="product-info">
          <h3 class="product-title">${title}</h3>
          <p class="product-price">$${price}</p>
          <div class="product-actions">
            <button class="add-to-cart" data-id="${id}">
              <i data-feather="shopping-cart"></i> Add to Cart
            </button>
            <button class="wishlist-btn" data-id="${id}">
              <i data-feather="heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }
}
customElements.define('product-card', ProductCard);