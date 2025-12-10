// This would be your main React entry point in a Vite project
// Since we're simulating a React Vite project structure, this would be replaced by actual React components

// API functions for product data
async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products/category/women\'s clothing?limit=8');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

// Cart functionality
class ShoppingCart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('cart')) || [];
  }

  addItem(product) {
    const existingItem = this.items.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    this.saveToLocalStorage();
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.saveToLocalStorage();
  }

  updateQuantity(productId, newQuantity) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      item.quantity = newQuantity;
      this.saveToLocalStorage();
    }
  }

  getTotalItems() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getTotalPrice() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }

  clearCart() {
    this.items = [];
    this.saveToLocalStorage();
  }
}

// Initialize cart
const cart = new ShoppingCart();

// Utility functions
function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

// Event listeners (would be handled by React in actual implementation)
document.addEventListener('DOMContentLoaded', async () => {
  // In a real React app, this would be handled by your component's useEffect
  const products = await fetchProducts();
  console.log('Products loaded:', products);
  
  // Update cart count in navbar
  updateCartCount();
});

function updateCartCount() {
  const cartCountElements = document.querySelectorAll('.cart-count');
  const count = cart.getTotalItems();
  cartCountElements.forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}