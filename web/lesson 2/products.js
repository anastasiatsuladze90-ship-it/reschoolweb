// Products functionality for TechStore

let currentProducts = [];
let currentFilters = {
    search: '',
    category: 'all',
    brand: 'all',
    minPrice: '',
    maxPrice: ''
};
let currentSort = 'default';

// Initialize products page
function initializeProductsPage() {
    currentProducts = [...products];
    renderProducts();
    initializeFilters();
    initializeSearch();
    initializeSort();
}

// Render products grid
function renderProducts(productsToRender = currentProducts) {
    const productsContainer = document.getElementById('products');
    if (!productsContainer) return;
    
    if (productsToRender.length === 0) {
        productsContainer.innerHTML = '<p class="no-products">პროდუქტები ვერ მოიძებნა</p>';
        return;
    }
    
    const productsHTML = productsToRender.map(product => `
        <div class="product" data-product-id="${product.id}">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" onclick="showProductQuickView(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                <div class="product-overlay">
                    <button onclick="showProductQuickView(${JSON.stringify(product).replace(/"/g, '&quot;')})" class="quick-view-btn">სწრაფი ნახვა</button>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-brand">${product.brand}</p>
                <p class="product-price">${formatPrice ? formatPrice(product.price) : product.price + '₾'}</p>
                <button onclick="addToCart('${product.name}', ${product.price})" class="add-to-cart-btn">კალათაში</button>
            </div>
        </div>
    `).join('');
    
    productsContainer.innerHTML = productsHTML;
}

// Initialize search functionality
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            currentFilters.search = this.value;
            applyFilters();
        }, 300);
    });
}

// Initialize filter functionality
function initializeFilters() {
    // Category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            currentFilters.category = this.value;
            applyFilters();
        });
    }
    
    // Brand filter
    const brandFilter = document.getElementById('brand-filter');
    if (brandFilter) {
        brandFilter.addEventListener('change', function() {
            currentFilters.brand = this.value;
            applyFilters();
        });
    }
    
    // Price range filters
    const minPriceFilter = document.getElementById('min-price');
    const maxPriceFilter = document.getElementById('max-price');
    
    if (minPriceFilter) {
        minPriceFilter.addEventListener('input', function() {
            currentFilters.minPrice = this.value;
            applyFilters();
        });
    }
    
    if (maxPriceFilter) {
        maxPriceFilter.addEventListener('input', function() {
            currentFilters.maxPrice = this.value;
            applyFilters();
        });
    }
    
    // Clear filters button
    const clearFiltersBtn = document.getElementById('clear-filters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }
    
    // Populate filter options
    populateFilterOptions();
}

// Populate filter options
function populateFilterOptions() {
    // Get unique categories
    const categories = [...new Set(products.map(p => p.category))];
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.innerHTML = '<option value="all">ყველა კატეგორია</option>' +
            categories.map(cat => <option value="${cat}">${cat}</option>).join('');
    }
    
    // Get unique brands
    const brands = [...new Set(products.map(p => p.brand))];
    const brandFilter = document.getElementById('brand-filter');
    if (brandFilter) {
        brandFilter.innerHTML = '<option value="all">ყველა ბრენდი</option>' +
            brands.map(brand => <option value="${brand}">${brand}</option>).join('');
    }
    
    // Set price range
    const prices = products.map(p => p.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    
    const minPriceFilter = document.getElementById('min-price');
    const maxPriceFilter = document.getElementById('max-price');
    
    if (minPriceFilter) {
        minPriceFilter.min = minPrice;
        minPriceFilter.max = maxPrice;
        minPriceFilter.value = minPrice;
    }
    
    if (maxPriceFilter) {
        maxPriceFilter.min = minPrice;
        maxPriceFilter.max = maxPrice;
        maxPriceFilter.value = maxPrice;
    }
    
    // Update price display
    updatePriceDisplay();
}

// Update price display
function updatePriceDisplay() {
    const minPriceFilter = document.getElementById('min-price');
    const maxPriceFilter = document.getElementById('max-price');
    const priceDisplay = document.getElementById('price-range-display');
    
    if (minPriceFilter && maxPriceFilter && priceDisplay) {
        const updateDisplay = () => {
            priceDisplay.textContent = ${minPriceFilter.value}₾ - ${maxPriceFilter.value}₾;
        };
        
        minPriceFilter.addEventListener('input', updateDisplay);
        maxPriceFilter.addEventListener('input', updateDisplay);
        updateDisplay();
    }
}

// Initialize sort functionality
function initializeSort() {
    const sortSelect = document.getElementById('sort-select');
    if (!sortSelect) return;
    
    sortSelect.addEventListener('change', function() {
        currentSort = this.value;
        applyFilters();
    });
}

// Apply all filters and sorting
function applyFilters() {
    let filteredProducts = filterProducts(currentFilters);
    filteredProducts = sortProducts(filteredProducts, currentSort);
    
    currentProducts = filteredProducts;
    renderProducts(filteredProducts);
    
    // Update results count
    updateResultsCount(filteredProducts.length);
}

// Clear all filters
function clearFilters() {
    currentFilters = {
        search: '',
        category: 'all',
        brand: 'all',
        minPrice: '',
        maxPrice: ''
    };
    currentSort = 'default';
    
    // Reset form elements
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) categoryFilter.value = 'all';
    
    const brandFilter = document.getElementById('brand-filter');
    if (brandFilter) brandFilter.value = 'all';
    
    const minPriceFilter = document.getElementById('min-price');
    const maxPriceFilter = document.getElementById('max-price');
    
    if (minPriceFilter && maxPriceFilter) {
        const prices = products.map(p => p.price);
        minPriceFilter.value = Math.min(...prices);
        maxPriceFilter.value = Math.max(...prices);
    }
    
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = 'default';
    
    applyFilters();
}

// Update results count
function updateResultsCount(count) {
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        resultsCount.textContent = ${count} პროდუქტი ნაპოვნია;
    }
}

// Toggle filter sidebar on mobile
function toggleFilterSidebar() {
    const sidebar = document.querySelector('.filter-sidebar');
    const overlay = document.querySelector('.overlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
    }
}

// Close filter sidebar
function closeFilterSidebar() {
    const sidebar = document.querySelector('.filter-sidebar');
    const overlay = document.querySelector('.overlay');
    
    if (sidebar && overlay) {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    }
}

// Initialize product detail page
function initializeProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        const product = products.find(p => p.id === parseInt(productId));
        if (product) {
            loadProductDetail(product);
        } else {
            document.getElementById('product-detail').innerHTML = '<p>პროდუქტი ვერ მოიძებნა</p>';
        }
    }
}

// Load product detail
function loadProductDetail(product) {
    // Update page title
    document.title = ${product.name} - TechStore;
    
    // Update breadcrumb
    const breadcrumb = document.getElementById('product-breadcrumb');
    if (breadcrumb) {
        breadcrumb.textContent = product.name;
    }
    
    // Update product image
    const productImage = document.getElementById('product-main-image');
    if (productImage) {
        productImage.src = product.image;
        productImage.alt = product.name;
    }
    
    // Update product title
    const productTitle = document.getElementById('product-title');
    if (productTitle) {
        productTitle.textContent = product.name;
    }
    
    // Update product price
    const productPrice = document.getElementById('product-price');
    if (productPrice) {
        productPrice.textContent = formatPrice ? formatPrice(product.price) : product.price + '₾';
    }
    
    // Update product description
    const productDescription = document.getElementById('product-description');
    if (productDescription) {
        productDescription.textContent = product.description;
    }
    
    // Update specifications
    const specifications = document.getElementById('product-specifications');
    if (specifications) {
        specifications.innerHTML = product.specifications.map(spec => <li>${spec}</li>).join('');
    }
    
    // Add to cart button
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.onclick = () => {
            const quantity = parseInt(document.getElementById('quantity').value) || 1;
            addToCart(product.name, product.price, quantity);
        };
    }
}

// Initialize page based on current page
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch (currentPage) {
        case 'products.html':
            initializeProductsPage();
            break;
        case 'product-detail.html':
            initializeProductDetail();
            break;
    }
    
    // Add product styles if not already present
    if (!document.querySelector('#product-styles')) {
        const productStyles = document.createElement('style');
        productStyles.id = 'product-styles';
        productStyles.textContent = `
           
        `;
        document.head.appendChild(productStyles);
    }
});

// Export functions for use in other modules
window.Products = {
    initializeProductsPage,
    renderProducts,
    initializeProductDetail,
    loadProductDetail,
    toggleFilterSidebar,
    closeFilterSidebar,
    clearFilters
};
