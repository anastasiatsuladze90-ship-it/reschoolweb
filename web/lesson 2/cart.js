// Cart functionality for TechStore

// Add item to cart
function addToCart(name, price, quantity = 1) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: quantity,
            id: Date.now() // Simple ID for cart items
        });
    }
    
    updateCart();
    saveCart();
    updateCartCount();
    
    // Show notification
    if (typeof showNotification === 'function') {
        showNotification(${name} დაემატა კალათაში!);
    } else {
        alert(${name} დაემატა კალათაში!);
    }
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
    saveCart();
    updateCartCount();
    
    if (typeof showNotification === 'function') {
        showNotification('პროდუქტი წაიშალა კალათიდან');
    }
}

// Update item quantity in cart
function updateCartItemQuantity(itemId, newQuantity) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = newQuantity;
            updateCart();
            saveCart();
            updateCartCount();
        }
    }
}

// Clear entire cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('ნამდვილად გსურთ კალათის გასუფთავება?')) {
        cart = [];
        updateCart();
        saveCart();
        updateCartCount();
        
        if (typeof showNotification === 'function') {
            showNotification('კალათა გასუფთავდა');
        }
    }
}

// Update cart display
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const total = document.getElementById('total');
    const emptyCart = document.getElementById('empty-cart');
    const cartContent = document.getElementById('cart-content');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        cartItems.innerHTML = '<p>კალათა ცარიელია</p>';
        if (total) total.textContent = '0₾';
        if (checkoutBtn) checkoutBtn.style.display = 'none';
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartContent) cartContent.style.display = 'block';
    if (checkoutBtn) checkoutBtn.style.display = 'block';
    
    let cartHTML = '';
    let totalPrice = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        cartHTML += `
            <div class="cart-item" data-item-id="${item.id}">
                <div class="cart-item-info">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-price">${formatPrice ? formatPrice(item.price) : item.price + '₾'}</span>
                </div>
                <div class="cart-item-controls">
                    <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})" class="quantity-btn">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})" class="quantity-btn">+</button>
                </div>
                <div class="cart-item-total">
                    <span>${formatPrice ? formatPrice(itemTotal) : itemTotal + '₾'}</span>
                    <button onclick="removeFromCart(${item.id})" class="remove-btn">წაშლა</button>
                </div>
            </div>
        `;
    });
    
    cartItems.innerHTML = cartHTML;
    if (total) total.textContent = formatPrice ? formatPrice(totalPrice) : totalPrice + '₾';
}

// Update cart count in navigation
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'inline' : 'none';
    }
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        if (typeof showNotification === 'function') {
            showNotification('კალათა ცარიელია', 'error');
        } else {
            alert('კალათა ცარიელია');
        }
        return;
    }
    
    window.location.href = 'checkout.html';
}

// Initialize cart display on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCart();
    updateCartCount();
    
    // Add cart styles if not already present
    if (!document.querySelector('#cart-styles')) {
        const cartStyles = document.createElement('style');
        cartStyles.id = 'cart-styles';
        cartStyles.textContent = `
            .cart-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 15px;
                border-bottom: 1px solid #eee;
                background: white;
                margin-bottom: 10px;
                border-radius: 5px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            
            .cart-item:last-child {
                border-bottom: none;
            }
            
            .cart-item-info {
                flex: 1;
                display: flex;
                flex-direction: column;
                gap: 5px;
            }
            
            .cart-item-name {
                font-weight: bold;
                color: #2c3e50;
            }
            
            .cart-item-price {
                color: #7f8c8d;
                font-size: 0.9rem;
            }
            
            .cart-item-controls {
                display: flex;
                align-items: center;
                gap: 10px;
                margin: 0 20px;
            }
            
            .quantity-btn {
                width: 30px;
                height: 30px;
                border: 1px solid #ddd;
                background: white;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
            }
            
            .quantity-btn:hover {
                background: #f8f9fa;
                border-color: #3498db;
            }
            
            .quantity {
                min-width: 30px;
                text-align: center;
                font-weight: bold;
            }
            
            .cart-item-total {
                display: flex;
                flex-direction: column;
                align-items: flex-end;
                gap: 5px;
            }
            
            .cart-item-total span {
                font-weight: bold;
                color: #e74c3c;
            }
            
            .remove-btn {
                background: #e74c3c;
                color: white;
                border: none;
                padding: 5px 10px;
                border-radius: 3px;
                cursor: pointer;
                font-size: 0.8rem;
            }
            
            .remove-btn:hover {
                background: #c0392b;
            }
            
            .cart-summary {
                background: white;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                margin-top: 20px;
            }
            
            .cart-total {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 15px;
            }
            
            .cart-total p {
                font-size: 1.5rem;
                font-weight: bold;
                color: #2c3e50;
            }
            
            .checkout-btn {
                background: #27ae60;
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 1.1rem;
                font-weight: bold;
                width: 100%;
            }
            
            .checkout-btn:hover {
                background: #229954;
            }
            
            .clear-cart-btn {
                background: #e74c3c;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                cursor: pointer;
                width: 100%;
            }
            
            .clear-cart-btn:hover {
                background: #c0392b;
            }
            
            .continue-shopping-btn {
                display: inline-block;
                background: #3498db;
                color: white;
                text-decoration: none;
                padding: 15px 30px;
                border-radius: 5px;
                margin-top: 20px;
            }
            
            .continue-shopping-btn:hover {
                background: #2980b9;
            }
            
            .cart-count {
                background: #e74c3c;
                color: white;
                border-radius: 50%;
                padding: 2px 6px;
                font-size: 0.8rem;
                margin-left: 5px;
                display: none;
            }
            
            @media (max-width: 768px) {
                .cart-item {
                    flex-direction: column;
                    gap: 15px;
                    text-align: center;
                }
                
                .cart-item-controls {
                    margin: 0;
                }
                
                .cart-item-total {
                    align-items: center;
                }
            }
        `;
        document.head.appendChild(cartStyles);
    }
});

// Export functions for use in other modules
window.Cart = {
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    clearCart,
    updateCart,
    updateCartCount,
    proceedToCheckout
};