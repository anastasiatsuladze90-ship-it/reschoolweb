// Checkout functionality for TechStore

let currentStep = 1;
let checkoutData = {
    address: {},
    payment: {},
    delivery: {}
};

// Initialize checkout page
function initializeCheckout() {
    // Load cart items
    loadCheckoutCartItems();
    
    // Initialize step navigation
    initializeStepNavigation();
    
    // Initialize payment method selection
    initializePaymentMethods();
    
    // Initialize form validations
    initializeFormValidations();
    
    // Update delivery cost
    updateDeliveryCost();
}

// Load cart items for checkout
function loadCheckoutCartItems() {
    const cartItems = document.getElementById('sidebar-items') || document.getElementById('order-items');
    const subtotalElement = document.getElementById('sidebar-subtotal') || document.getElementById('subtotal');
    const totalElement = document.getElementById('sidebar-total') || document.getElementById('final-total');
    
    if (!cartItems || cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    let cartHTML = '';
    let totalPrice = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        cartHTML += `
            <div class="checkout-item">
                <span class="item-name">${item.name} x${item.quantity}</span>
                <span class="item-price">${formatPrice ? formatPrice(itemTotal) : itemTotal + '₾'}</span>
            </div>
        `;
    });
    
    cartItems.innerHTML = cartHTML;
    
    if (subtotalElement) {
        subtotalElement.textContent = formatPrice ? formatPrice(totalPrice) : totalPrice + '₾';
    }
    
    updateTotalPrice();
}

// Initialize step navigation
function initializeStepNavigation() {
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        step.addEventListener('click', function() {
            const stepNumber = parseInt(this.dataset.step);
            if (stepNumber <= currentStep || stepNumber === currentStep + 1) {
                goToStep(stepNumber);
            }
        });
    });
}

// Go to specific step
function goToStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.checkout-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Update step indicators
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.remove('active', 'completed');
        if (index + 1 < stepNumber) {
            step.classList.add('completed');
        } else if (index + 1 === stepNumber) {
            step.classList.add('active');
        }
    });
    
    // Show current step
    const currentStepElement = document.getElementById(getStepId(stepNumber));
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }
    
    currentStep = stepNumber;
}

// Get step ID
function getStepId(stepNumber) {
    const stepIds = {
        1: 'address-step',
        2: 'payment-step',
        3: 'confirmation-step'
    };
    return stepIds[stepNumber];
}

// Next step
function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < 3) {
            goToStep(currentStep + 1);
        }
    }
}

// Previous step
function prevStep() {
    if (currentStep > 1) {
        goToStep(currentStep - 1);
    }
}

// Validate current step
function validateCurrentStep() {
    switch (currentStep) {
        case 1:
            return validateAddressStep();
        case 2:
            return validatePaymentStep();
        case 3:
            return true;
        default:
            return false;
    }
}

// Validate address step
function validateAddressStep() {
    const requiredFields = ['first-name', 'last-name', 'email', 'phone', 'address', 'city', 'zip-code'];
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field || !field.value.trim()) {
            showFieldError(fieldId, 'ეს ველი სავალდებულოა');
            isValid = false;
        } else {
            clearFieldError(fieldId);
        }
    });
    
    // Validate email
    const email = document.getElementById('email');
    if (email && !validateEmail(email.value)) {
        showFieldError('email', 'შეიყვანეთ სწორი ელ-ფოსტა');
        isValid = false;
    }
    
    // Validate phone
    const phone = document.getElementById('phone');
    if (phone && !validatePhone(phone.value)) {
        showFieldError('phone', 'შეიყვანეთ სწორი ტელეფონის ნომერი');
        isValid = false;
    }
    
    if (isValid) {
        // Save address data
        checkoutData.address = {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            zipCode: document.getElementById('zip-code').value,
            deliveryMethod: document.getElementById('delivery-method').value
        };
        
        updateDeliveryCost();
    }
    
    return isValid;
}

// Validate payment step
function validatePaymentStep() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
    if (!paymentMethod) {
        showNotification('აირჩიეთ გადახდის მეთოდი', 'error');
        return false;
    }
    
    checkoutData.payment.method = paymentMethod.value;
    
    if (paymentMethod.value === 'card') {
        const cardFields = ['card-number', 'expiry-date', 'cvv', 'cardholder-name'];
        let isValid = true;
        
        cardFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (!field || !field.value.trim()) {
                showFieldError(fieldId, 'ეს ველი სავალდებულოა');
                isValid = false;
            } else {
                clearFieldError(fieldId);
            }
        });
        
        // Basic card validation
        const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
        if (cardNumber.length < 13 || cardNumber.length > 19) {
            showFieldError('card-number', 'ბარათის ნომერი არასწორია');
            isValid = false;
        }
        
        // CVV validation
        const cvv = document.getElementById('cvv').value;
        if (cvv.length < 3 || cvv.length > 4) {
            showFieldError('cvv', 'CVV არასწორია');
            isValid = false;
        }
        
        if (isValid) {
            checkoutData.payment.card = {
                number: cardNumber,
                expiry: document.getElementById('expiry-date').value,
                cvv: cvv,
                holderName: document.getElementById('cardholder-name').value
            };
        }
        
        return isValid;
    }
    
    return true;
}

// Initialize payment methods
function initializePaymentMethods() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const cardDetails = document.getElementById('card-details');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'card') {
                cardDetails.classList.add('active');
            } else {
                cardDetails.classList.remove('active');
            }
        });
    });
}

// Initialize form validations
function initializeFormValidations() {
    // Real-time validation for email
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showFieldError('email', 'შეიყვანეთ სწორი ელ-ფოსტა');
            } else {
                clearFieldError('email');
            }
        });
    }
    
    // Real-time validation for phone
    const phoneField = document.getElementById('phone');
    if (phoneField) {
        phoneField.addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                showFieldError('phone', 'შეიყვანეთ სწორი ტელეფონის ნომერი');
            } else {
                clearFieldError('phone');
            }
        });
    }
    
    // Card number formatting
    const cardNumberField = document.getElementById('card-number');
    if (cardNumberField) {
        cardNumberField.addEventListener('input', function() {
            let value = this.value.replace(/\s/g, '');
            value = value.replace(/(.{4})/g, '$1 ').trim();
            this.value = value;
        });
    }
    
    // Expiry date formatting
    const expiryField = document.getElementById('expiry-date');
    if (expiryField) {
        expiryField.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            this.value = value;
        });
    }
}

// Update delivery cost
function updateDeliveryCost() {
    const deliveryMethod = document.getElementById('delivery-method');
    const deliveryCostElement = document.getElementById('sidebar-delivery') || document.getElementById('delivery-cost');
    
    if (deliveryMethod && deliveryCostElement) {
        const costs = {
            'standard': 0,
            'express': 15,
            'same-day': 25
        };
        
        const cost = costs[deliveryMethod.value] || 0;
        deliveryCostElement.textContent = formatPrice ? formatPrice(cost) : cost + '₾';
        
        updateTotalPrice();
    }
}

// Update total price
function updateTotalPrice() {
    const subtotalElement = document.getElementById('sidebar-subtotal') || document.getElementById('subtotal');
    const deliveryCostElement = document.getElementById('sidebar-delivery') || document.getElementById('delivery-cost');
    const totalElement = document.getElementById('sidebar-total') || document.getElementById('final-total');
    
    if (subtotalElement && deliveryCostElement && totalElement) {
        const subtotal = parseFloat(subtotalElement.textContent.replace('₾', '')) || 0;
        const delivery = parseFloat(deliveryCostElement.textContent.replace('₾', '')) || 0;
        const total = subtotal + delivery;
        
        totalElement.textContent = formatPrice ? formatPrice(total) : total + '₾';
    }
}

// Place order
function placeOrder() {
    if (validateCurrentStep()) {
        // Show loading state
        const placeOrderBtn = document.querySelector('.place-order-btn');
        if (placeOrderBtn) {
            placeOrderBtn.textContent = 'მუშავდება...';
            placeOrderBtn.disabled = true;
        }
        
        // Simulate order processing
        setTimeout(() => {
            // Clear cart
            cart = [];
            saveCart();
            
            // Show success message
            showNotification('შეკვეთა წარმატებით განხორციელდა!', 'success');
            
            // Redirect to success page or show confirmation
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }, 3000);
    }
}

// Initialize checkout when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('checkout.html')) {
        initializeCheckout();
    }
});

// Export functions
window.Checkout = {
    initializeCheckout,
    goToStep,
    nextStep,
    prevStep,
    placeOrder,
    updateDeliveryCost
};
// Checkout functionality for TechStore

let currentStep = 1;
let checkoutData = {
    address: {},
    payment: {},
    delivery: {}
};

// Initialize checkout page
function initializeCheckout() {
    // Load cart items
    loadCheckoutCartItems();
    
    // Initialize step navigation
    initializeStepNavigation();
    
    // Initialize payment method selection
    initializePaymentMethods();
    
    // Initialize form validations
    initializeFormValidations();
    
    // Update delivery cost
    updateDeliveryCost();
}

// Load cart items for checkout
function loadCheckoutCartItems() {
    const cartItems = document.getElementById('sidebar-items') || document.getElementById('order-items');
    const subtotalElement = document.getElementById('sidebar-subtotal') || document.getElementById('subtotal');
    const totalElement = document.getElementById('sidebar-total') || document.getElementById('final-total');
    
    if (!cartItems || cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    let cartHTML = '';
    let totalPrice = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;
        
        cartHTML += `
            <div class="checkout-item">
                <span class="item-name">${item.name} x${item.quantity}</span>
                <span class="item-price">${formatPrice ? formatPrice(itemTotal) : itemTotal + '₾'}</span>
            </div>
        `;
    });
    
    cartItems.innerHTML = cartHTML;
    
    if (subtotalElement) {
        subtotalElement.textContent = formatPrice ? formatPrice(totalPrice) : totalPrice + '₾';
    }
    
    updateTotalPrice();
}

// Initialize step navigation
function initializeStepNavigation() {
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        step.addEventListener('click', function() {
            const stepNumber = parseInt(this.dataset.step);
            if (stepNumber <= currentStep || stepNumber === currentStep + 1) {
                goToStep(stepNumber);
            }
        });
    });
}

// Go to specific step
function goToStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.checkout-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Update step indicators
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.remove('active', 'completed');
        if (index + 1 < stepNumber) {
            step.classList.add('completed');
        } else if (index + 1 === stepNumber) {
            step.classList.add('active');
        }
    });
    
    // Show current step
    const currentStepElement = document.getElementById(getStepId(stepNumber));
    if (currentStepElement) {
        currentStepElement.classList.add('active');
    }
    
    currentStep = stepNumber;
}

// Get step ID
function getStepId(stepNumber) {
    const stepIds = {
        1: 'address-step',
        2: 'payment-step',
        3: 'confirmation-step'
    };
    return stepIds[stepNumber];
}

// Next step
function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < 3) {
            goToStep(currentStep + 1);
        }
    }
}

// Previous step
function prevStep() {
    if (currentStep > 1) {
        goToStep(currentStep - 1);
    }
}

// Validate current step
function validateCurrentStep() {
    switch (currentStep) {
        case 1:
            return validateAddressStep();
        case 2:
            return validatePaymentStep();
        case 3:
            return true;
        default:
            return false;
    }
}

// Validate address step
function validateAddressStep() {
    const requiredFields = ['first-name', 'last-name', 'email', 'phone', 'address', 'city', 'zip-code'];
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field || !field.value.trim()) {
            showFieldError(fieldId, 'ეს ველი სავალდებულოა');
            isValid = false;
        } else {
            clearFieldError(fieldId);
        }
    });
    
    // Validate email
    const email = document.getElementById('email');
    if (email && !validateEmail(email.value)) {
        showFieldError('email', 'შეიყვანეთ სწორი ელ-ფოსტა');
        isValid = false;
    }
    
    // Validate phone
    const phone = document.getElementById('phone');
    if (phone && !validatePhone(phone.value)) {
        showFieldError('phone', 'შეიყვანეთ სწორი ტელეფონის ნომერი');
        isValid = false;
    }
    
    if (isValid) {
        // Save address data
        checkoutData.address = {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            zipCode: document.getElementById('zip-code').value,
            deliveryMethod: document.getElementById('delivery-method').value
        };
        
        updateDeliveryCost();
    }
    
    return isValid;
}

// Validate payment step
function validatePaymentStep() {
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
    if (!paymentMethod) {
        showNotification('აირჩიეთ გადახდის მეთოდი', 'error');
        return false;
    }
    
    checkoutData.payment.method = paymentMethod.value;
    
    if (paymentMethod.value === 'card') {
        const cardFields = ['card-number', 'expiry-date', 'cvv', 'cardholder-name'];
        let isValid = true;
        
        cardFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (!field || !field.value.trim()) {
                showFieldError(fieldId, 'ეს ველი სავალდებულოა');
                isValid = false;
            } else {
                clearFieldError(fieldId);
            }
        });
        
        // Basic card validation
        const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
        if (cardNumber.length < 13 || cardNumber.length > 19) {
            showFieldError('card-number', 'ბარათის ნომერი არასწორია');
            isValid = false;
        }
        
        // CVV validation
        const cvv = document.getElementById('cvv').value;
        if (cvv.length < 3 || cvv.length > 4) {
            showFieldError('cvv', 'CVV არასწორია');
            isValid = false;
        }
        
        if (isValid) {
            checkoutData.payment.card = {
                number: cardNumber,
                expiry: document.getElementById('expiry-date').value,
                cvv: cvv,
                holderName: document.getElementById('cardholder-name').value
            };
        }
        
        return isValid;
    }
    
    return true;
}

// Initialize payment methods
function initializePaymentMethods() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const cardDetails = document.getElementById('card-details');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'card') {
                cardDetails.classList.add('active');
            } else {
                cardDetails.classList.remove('active');
            }
        });
    });
}

// Initialize form validations
function initializeFormValidations() {
    // Real-time validation for email
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                showFieldError('email', 'შეიყვანეთ სწორი ელ-ფოსტა');
            } else {
                clearFieldError('email');
            }
        });
    }
    
    // Real-time validation for phone
    const phoneField = document.getElementById('phone');
    if (phoneField) {
        phoneField.addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                showFieldError('phone', 'შეიყვანეთ სწორი ტელეფონის ნომერი');
            } else {
                clearFieldError('phone');
            }
        });
    }
    
    // Card number formatting
    const cardNumberField = document.getElementById('card-number');
    if (cardNumberField) {
        cardNumberField.addEventListener('input', function() {
            let value = this.value.replace(/\s/g, '');
            value = value.replace(/(.{4})/g, '$1 ').trim();
            this.value = value;
        });
    }
    
    // Expiry date formatting
    const expiryField = document.getElementById('expiry-date');
    if (expiryField) {
        expiryField.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            this.value = value;
        });
    }
}

// Update delivery cost
function updateDeliveryCost() {
    const deliveryMethod = document.getElementById('delivery-method');
    const deliveryCostElement = document.getElementById('sidebar-delivery') || document.getElementById('delivery-cost');
    
    if (deliveryMethod && deliveryCostElement) {
        const costs = {
            'standard': 0,
            'express': 15,
            'same-day': 25
        };
        
        const cost = costs[deliveryMethod.value] || 0;
        deliveryCostElement.textContent = formatPrice ? formatPrice(cost) : cost + '₾';
        
        updateTotalPrice();
    }
}

// Update total price
function updateTotalPrice() {
    const subtotalElement = document.getElementById('sidebar-subtotal') || document.getElementById('subtotal');
    const deliveryCostElement = document.getElementById('sidebar-delivery') || document.getElementById('delivery-cost');
    const totalElement = document.getElementById('sidebar-total') || document.getElementById('final-total');
    
    if (subtotalElement && deliveryCostElement && totalElement) {
        const subtotal = parseFloat(subtotalElement.textContent.replace('₾', '')) || 0;
        const delivery = parseFloat(deliveryCostElement.textContent.replace('₾', '')) || 0;
        const total = subtotal + delivery;
        
        totalElement.textContent = formatPrice ? formatPrice(total) : total + '₾';
    }
}

// Place order
function placeOrder() {
    if (validateCurrentStep()) {
        // Show loading state
        const placeOrderBtn = document.querySelector('.place-order-btn');
        if (placeOrderBtn) {
            placeOrderBtn.textContent = 'მუშავდება...';
            placeOrderBtn.disabled = true;
        }
        
        // Simulate order processing
        setTimeout(() => {
            // Clear cart
            cart = [];
            saveCart();
            
            // Show success message
            showNotification('შეკვეთა წარმატებით განხორციელდა!', 'success');
            
            // Redirect to success page or show confirmation
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }, 3000);
    }
}

// Initialize checkout when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('checkout.html')) {
        initializeCheckout();
    }
});

// Export functions
window.Checkout = {
    initializeCheckout,
    goToStep,
    nextStep,
    prevStep,
    placeOrder,
    updateDeliveryCost
};