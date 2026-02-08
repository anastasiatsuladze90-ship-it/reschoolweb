let cart = [];

function addToCart(name, price) {
    let existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    updateCart();
    alert(name + ' დაემატა კალათაში!');
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const total = document.getElementById('total');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>კალათა ცარიელია</p>';
        total.textContent = '0₾';
        return;
    }
    
    let cartHTML = '';
    let totalPrice = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <span>${item.name} x${item.quantity}</span>
                <span>${itemTotal}₾</span>
            </div>
        `;
    });
    
    cartItems.innerHTML = cartHTML;
    total.textContent = totalPrice + '₾';
}

function clearCart() {
    cart = [];
    updateCart();
}


document.addEventListener('DOMContentLoaded', function() {
    updateCart()});