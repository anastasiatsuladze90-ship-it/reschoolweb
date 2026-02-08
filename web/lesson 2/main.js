// Main JavaScript file for TechStore
// Global variables and common functionality

// Global cart array
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Global products data
const products = [
    {
        id: 1,
        name: 'MacBook Pro',
        price: 2500,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop',
        category: 'laptops',
        brand: 'Apple',
        description: 'ძლიერი და სწრაფი ლეპტოპი პროფესიონალებისთვის',
        specifications: ['13-inch Retina Display', 'M2 Chip', '8GB RAM', '256GB SSD'],
        inStock: true
    },
    {
        id: 2,
        name: 'iPhone 15',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=200&fit=crop',
        category: 'phones',
        brand: 'Apple',
        description: 'ახალი iPhone 15 ყველაზე მოწინავე ტექნოლოგიებით',
        specifications: ['6.1-inch Super Retina XDR', 'A17 Pro Chip', '48MP Camera', 'USB-C'],
        inStock: true
    },
    {
        id: 3,
        name: 'AirPods',
        price: 250,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop',
        category: 'audio',
        brand: 'Apple',
        description: 'უსადენო ყურსასმენები კარგი ხმის ხარისხით',
        specifications: ['Active Noise Cancellation', 'Spatial Audio', '30-hour battery', 'Wireless charging'],
        inStock: true
    },
    {
        id: 4,
        name: 'PlayStation 5',
        price: 600,
        image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=300&h=200&fit=crop',
        category: 'gaming',
        brand: 'Sony',
        description: 'ახალი თაობის სათამაშო კონსოლი',
        specifications: ['4K Gaming', 'Ray Tracing', '825GB SSD', 'DualSense Controller'],
        inStock: true
    },
    {
        id: 5,
        name: 'Samsung Galaxy',
        price: 1000,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop',
        category: 'phones',
        brand: 'Samsung',
        description: 'Android სმარტფონი მოწინავე კამერით',
        specifications: ['6.7-inch AMOLED', 'Snapdragon 8 Gen 2', '108MP Camera', '5G'],
        inStock: true
    },
    {
        id: 6,
        name: 'Dell Laptop',
        price: 1800,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop',
        category: 'laptops',
        brand: 'Dell',
        description: 'ბიზნეს კლასის ლეპტოპი',
        specifications: ['15.6-inch FHD', 'Intel i7', '16GB RAM', '512GB SSD'],
        inStock: true
    },
    {
        id: 7,
        name: 'Sony WH-1000XM4',
        price: 350,
        image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=200&fit=crop',
        category: 'audio',
        brand: 'Sony',
        description: 'პრემიუმ ყურსასმენები ხმაურის გაუქმებით',
        specifications: ['Industry-leading noise canceling', '30-hour battery', 'Quick charge', 'Touch controls'],
        inStock: true
    },
    {
        id: 8,
        name: 'Nintendo Switch',
        price: 400,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop',
        category: 'gaming',
        brand: 'Nintendo',
        description: 'ჰიბრიდული სათამაშო კონსოლი',
        specifications: ['6.2-inch touchscreen', 'Joy-Con controllers', '32GB storage', 'Portable & docked'],
        inStock: true
    }
];

// Utility functions
function formatPrice(price) {
    return price + '₾';
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = notification ${type};
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Search functionality
function performSearch(query) {
    if (!query.trim()) return products;
    
    const searchTerm = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm)
    );
}

// Filter functionality
function filterProducts(filters) {
    let filteredProducts = [...products];
    
    // Category filter
    if (filters.category && filters.category !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === filters.category);
    }
    
    // Brand filter
    if (filters.brand && filters.brand !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.brand === filters.brand);
    }
    
    // Price range filter
    if (filters.minPrice) {
        filteredProducts = filteredProducts.filter(product => product.price >= parseInt(filters.minPrice));
    }
    if (filters.maxPrice) {
        filteredProducts = filteredProducts.filter(product => product.price <= parseInt(filters.maxPrice));
    }
    
    // Search filter
    if (filters.search) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
            product.description.toLowerCase().includes(filters.search.toLowerCase()) ||
            product.brand.toLowerCase().includes(filters.search.toLowerCase())
        );
    }
    
    return filteredProducts;
}

// Sort functionality
function sortProducts(products, sortBy) {
    const sortedProducts = [...products];
    
    switch (sortBy) {
        case 'price-low':
            return sortedProducts.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sortedProducts.sort((a, b) => b.price - a.price);
        case 'name-asc':
            return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
            return sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
        default:
            return sortedProducts;
    }
}

// Product Quick View Modal
function showProductQuickView(product) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${product.name}</h2>
                <button class="close-btn" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="quick-view-content">
                    <div class="quick-view-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="quick-view-info">
                        <p class="quick-view-price">${formatPrice(product.price)}</p>
                        <p class="quick-view-description">${product.description}</p>
                        <div class="quick-view-specs">
                            <h4>ტექნიკური მახასიათებლები:</h4>
                            <ul>
                                ${product.specifications.map(spec => <li>${spec}</li>).join('')}
                            </ul>
                        </div>
                        <div class="quick-view-actions">
                            <button onclick="addToCart('${product.name}', ${product.price})" class="add-to-cart-btn">
                                კალათაში დამატება
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        document.body.removeChild(modal);
    }
}

// Form validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{9,}$/;
    return phoneRegex.test(phone);
}

function validatePassword(password) {
    return password.length >= 6;
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + '-error');
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    field.style.borderColor = '#e74c3c';
}

function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + '-error');
    
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    field.style.borderColor = '#ddd';
}

// Local storage functions
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return null;
    }
}

// Initialize cart from localStorage
function initializeCart() {
    const savedCart = loadFromLocalStorage('cart');
    if (savedCart) {
        cart = savedCart;
    }
}

// Save cart to localStorage
function saveCart() {
    saveToLocalStorage('cart', cart);
}

// Update cart count in navigation
function updateCartCount() {
    const cartCount = document.getElementById('header-cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'inline' : 'none';
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    
    // Initialize search functionality if search input exists
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value;
            if (typeof filterProducts === 'function') {
                // This will be handled by products.js
            }
        });
    }
    
    // Initialize cart display if cart elements exist
    if (document.getElementById('cart-items')) {
        updateCart();
    }
    
    // Update cart count in header
    updateCartCount();
    
    // Add loading states to forms
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
                
                // Re-enable after 3 seconds (in case of errors)
                setTimeout(() => {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                }, 3000);
            }
        });
    });
});

// Export functions for use in other modules
window.TechStore = {
    cart,
    products,
    formatPrice,
    showNotification,
    performSearch,
    filterProducts,
    sortProducts,
    showProductQuickView,
    closeModal,
    validateEmail,
    validatePhone,
    validatePassword,
    showFieldError,
    clearFieldError,
    saveCart,
    saveToLocalStorage,
    loadFromLocalStorage
};