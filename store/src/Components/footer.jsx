class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background-color: var(--primary-color, #2c3e50);
          color: white;
          padding: 3rem 2rem;
          margin-top: 3rem;
        }
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
        }
        .footer-logo {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }
        .footer-about {
          margin-bottom: 1rem;
          color: #bdc3c7;
        }
        .footer-heading {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: white;
        }
        .footer-links {
          list-style: none;
        }
        .footer-link {
          margin-bottom: 0.5rem;
        }
        .footer-link a {
          color: #bdc3c7;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .footer-link a:hover {
          color: #f1c40f;
        }
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        .social-link {
          color: white;
          background-color: rgba(255, 255, 255, 0.1);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.3s ease;
        }
        .social-link:hover {
          background-color: rgba(255, 255, 255, 0.2);
        }
        .copyright {
          text-align: center;
          margin-top: 3rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          color: #bdc3c7;
        }
        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
          }
        }
      </style>
      <footer>
        <div class="footer-container">
          <div class="footer-col">
            <div class="footer-logo">ThreadTrove</div>
            <p class="footer-about">
              Premium clothing for the modern individual. Quality meets style in every stitch.
            </p>
            <div class="social-links">
              <a href="#" class="social-link"><i data-feather="facebook"></i></a>
              <a href="#" class="social-link"><i data-feather="twitter"></i></a>
              <a href="#" class="social-link"><i data-feather="instagram"></i></a>
              <a href="#" class="social-link"><i data-feather="youtube"></i></a>
            </div>
          </div>
          <div class="footer-col">
            <h4 class="footer-heading">Shop</h4>
            <ul class="footer-links">
              <li class="footer-link"><a href="#">All Products</a></li>
              <li class="footer-link"><a href="#">New Arrivals</a></li>
              <li class="footer-link"><a href="#">Best Sellers</a></li>
              <li class="footer-link"><a href="#">Sale Items</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4 class="footer-heading">Help</h4>
            <ul class="footer-links">
              <li class="footer-link"><a href="#">Customer Service</a></li>
              <li class="footer-link"><a href="#">Shipping Policy</a></li>
              <li class="footer-link"><a href="#">Returns & Exchanges</a></li>
              <li class="footer-link"><a href="#">Size Guide</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4 class="footer-heading">Contact</h4>
            <ul class="footer-links">
              <li class="footer-link"><a href="#">Email Us</a></li>
              <li class="footer-link"><a href="#">Live Chat</a></li>
              <li class="footer-link"><a href="#">Store Locations</a></li>
              <li class="footer-link"><a href="#">Careers</a></li>
            </ul>
          </div>
        </div>
        <div class="copyright">
          &copy; ${new Date().getFullYear()} ThreadTrove. All rights reserved.
        </div>
      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);