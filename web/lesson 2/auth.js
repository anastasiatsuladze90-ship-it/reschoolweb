// Authentication functionality for TechStore

// User data storage (in real app, this would be server-side)
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Register new user
function registerUser(userData) {
    // Check if user already exists
    const existingUser = users.find(user => user.email === userData.email);
    if (existingUser) {
        showNotification('მომხმარებელი ამ ელ-ფოსტით უკვე არსებობს', 'error');
        return false;
    }
    
    // Validate password strength
    if (!validatePassword(userData.password)) {
        showNotification('პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო', 'error');
        return false;
    }
    
    // Check password confirmation
    if (userData.password !== userData.confirmPassword) {
        showNotification('პაროლები არ ემთხვევა', 'error');
        return false;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phone,
        password: userData.password, // In real app, this should be hashed
        addresses: [],
        orders: [],
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto-login after registration
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showNotification('რეგისტრაცია წარმატებით დასრულდა!', 'success');
    return true;
}

// Login user
function loginUser(email, password) {
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showNotification(`მოგესალმებით, ${user.firstName}`, 'success');
        return true;
    } else {
        showNotification('ელ-ფოსტა ან პაროლი არასწორია', 'error');
        return false;
    }
}

// Logout user
function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showNotification('წარმატებით გამოხვედით სისტემიდან', 'success');
}

// Check if user is logged in
function isLoggedIn() {
    return currentUser !== null;
}

// Get current user
function getCurrentUser() {
    return currentUser;
}

// Update user profile
function updateUserProfile(profileData) {
    if (!currentUser) return false;
    
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...profileData };
        currentUser = users[userIndex];
        
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showNotification('პროფილი წარმატებით განახლდა', 'success');
        return true;
    }
    
    return false;
}

// Change password
function changePassword(currentPassword, newPassword) {
    if (!currentUser) return false;
    
    if (currentUser.password !== currentPassword) {
        showNotification('მიმდინარე პაროლი არასწორია', 'error');
        return false;
    }
    
    if (!validatePassword(newPassword)) {
        showNotification('ახალი პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო', 'error');
        return false;
    }
    
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex].password = newPassword;
        currentUser.password = newPassword;
        
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showNotification('პაროლი წარმატებით შეიცვალა', 'success');
        return true;
    }
    
    return false;
}

// Add address
function addAddress(addressData) {
    if (!currentUser) return false;
    
    const newAddress = {
        id: Date.now(),
        title: addressData.title,
        street: addressData.street,
        city: addressData.city,
        zipCode: addressData.zipCode,
        country: addressData.country,
        isDefault: currentUser.addresses.length === 0
    };
    
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex].addresses.push(newAddress);
        currentUser.addresses.push(newAddress);
        
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showNotification('მისამართი წარმატებით დაემატა', 'success');
        return true;
    }
    
    return false;
}

// Delete user account
function deleteUserAccount() {
    if (!currentUser) return false;
    
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users.splice(userIndex, 1);
        currentUser = null;
        
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showNotification('ანგარიში წარმატებით წაიშალა', 'success');
        return true;
    }
    
    return false;
}

// Initialize authentication
function initializeAuth() {
    // Check if user is logged in
    if (isLoggedIn()) {
        updateAuthUI();
    }
    
    // Initialize login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (loginUser(email, password)) {
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }
        });
    }
    
    // Initialize register form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                firstName: document.getElementById('first-name').value,
                lastName: document.getElementById('last-name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                password: document.getElementById('password').value,
                confirmPassword: document.getElementById('confirm-password').value
            };
            
            if (registerUser(formData)) {
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }
        });
        
        // Password strength indicator
        const passwordField = document.getElementById('password');
        if (passwordField) {
            passwordField.addEventListener('input', function() {
                updatePasswordStrength(this.value);
            });
        }
        
        // Confirm password validation
        const confirmPasswordField = document.getElementById('confirm-password');
        if (confirmPasswordField) {
            confirmPasswordField.addEventListener('input', function() {
                const password = document.getElementById('password').value;
                if (this.value && this.value !== password) {
                    showFieldError('confirm-password', 'პაროლები არ ემთხვევა');
                } else {
                    clearFieldError('confirm-password');
                }
            });
        }
    }
    
    // Initialize profile page
    if (window.location.pathname.includes('profile.html')) {
        initializeProfilePage();
    }
}

// Update password strength indicator
function updatePasswordStrength(password) {
    const strengthIndicator = document.getElementById('password-strength');
    if (!strengthIndicator) return;
    
    let strength = 'weak';
    if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
        strength = 'strong';
    } else if (password.length >= 6) {
        strength = 'medium';
    }
    
    strengthIndicator.className = `password-strength ${strength}`;
}

// Update authentication UI
function updateAuthUI() {
    const user = getCurrentUser();
    if (!user) return;
    
    // Update profile information if on profile page
    if (window.location.pathname.includes('profile.html')) {
        document.getElementById('profile-first-name').value = user.firstName || '';
        document.getElementById('profile-last-name').value = user.lastName || '';
        document.getElementById('profile-email').value = user.email || '';
        document.getElementById('profile-phone').value = user.phone || '';
        
        // Load addresses
        loadUserAddresses();
        
        // Load orders
        loadUserOrders();
    }
    
    // Update navigation
    const nav = document.querySelector('nav');
    if (nav) {
        // Remove login/register links and add profile link
        const existingAuthLinks = nav.querySelectorAll('.auth-link');
        existingAuthLinks.forEach(link => link.remove());
        
        const profileLink = document.createElement('a');
        profileLink.href = 'profile.html';
        profileLink.textContent = user.firstName;
        profileLink.className = 'auth-link';
        nav.appendChild(profileLink);
        
        const logoutBtn = document.createElement('button');
        logoutBtn.textContent = 'გასვლა';
        logoutBtn.className = 'logout-btn';
        logoutBtn.onclick = () => {
            logoutUser();
            window.location.href = 'index.html';
        };
        nav.appendChild(logoutBtn);
    }
}

// Initialize profile page
function initializeProfilePage() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    // Profile navigation
    const profileNavBtns = document.querySelectorAll('.profile-nav-btn');
    profileNavBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const section = this.dataset.section;
            showProfileSection(section);
        });
    });
    
    // Profile form
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const profileData = {
                firstName: document.getElementById('profile-first-name').value,
                lastName: document.getElementById('profile-last-name').value,
                email: document.getElementById('profile-email').value,
                phone: document.getElementById('profile-phone').value
            };
            
            updateUserProfile(profileData);
        });
    }
    
    // Password change form
    const passwordForm = document.getElementById('change-password-form');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const currentPassword = document.getElementById('current-password').value;
            const newPassword = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-new-password').value;
            
            if (newPassword !== confirmPassword) {
                showNotification('ახალი პაროლები არ ემთხვევა', 'error');
                return;
            }
            
            changePassword(currentPassword, newPassword);
        });
    }
    
    // Address form
    const addressForm = document.getElementById('address-form');
    if (addressForm) {
        addressForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const addressData = {
                title: document.getElementById('address-title').value,
                street: document.getElementById('address-street').value,
                city: document.getElementById('address-city').value,
                zipCode: document.getElementById('address-zip').value,
                country: document.getElementById('address-country').value
            };
            
            addAddress(addressData);
            hideAddAddressForm();
        });
    }
}

// Show profile section
function showProfileSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.profile-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav buttons
    document.querySelectorAll('.profile-nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Add active class to clicked button
    const clickedBtn = document.querySelector([`data-section=${sectionName}`]);
    if (clickedBtn) {
        clickedBtn.classList.add('active');
    }
}

// Load user addresses
function loadUserAddresses() {
    const user = getCurrentUser();
    const addressesList = document.getElementById('addresses-list');
    
    if (!user || !addressesList) return;
    
    if (user.addresses.length === 0) {
        addressesList.innerHTML = `
            <div class="no-addresses">
                <p>მისამართები არ მოიძებნა</p>
                <button onclick="showAddAddressForm()" class="add-address-btn">ახალი მისამართის დამატება</button>
            </div>
        `;
    } else {
        const addressesHTML = user.addresses.map(address => `
            <div class="address-item">
                <h4>${address.title}</h4>
                <p>${address.street}</p>
                <p>${address.city}, ${address.zipCode}</p>
                <p>${address.country}</p>
                ${address.isDefault ? '<span class="default-badge">მთავარი</span>' : ''}
                <button onclick="deleteAddress(${address.id})" class="delete-address-btn">წაშლა</button>
            </div>
        `).join('');
        
        addressesList.innerHTML = addressesHTML + `
            <button onclick="showAddAddressForm()" class="add-address-btn">ახალი მისამართის დამატება</button>
        `;
    }
}

// Load user orders
function loadUserOrders() {
    const user = getCurrentUser();
    const ordersList = document.getElementById('orders-list');
    
    if (!user || !ordersList) return;
    
    if (user.orders.length === 0) {
        ordersList.innerHTML = '<p>შეკვეთები არ მოიძებნა</p>';
    } else {
        const ordersHTML = user.orders.map(order => `
            <div class="order-item">
                <h4>შეკვეთა #${order.id}</h4>
                <p>თარიღი: ${new Date(order.date).toLocaleDateString('ka-GE')}</p>
                <p>სულ: ${order.total}₾</p>
                <p>სტატუსი: ${order.status}</p>
            </div>
        `).join('');
        
        ordersList.innerHTML = ordersHTML;
    }
}

// Show add address form
function showAddAddressForm() {
    const form = document.getElementById('add-address-form');
    if (form) {
        form.style.display = 'block';
    }
}

// Hide add address form
function hideAddAddressForm() {
    const form = document.getElementById('add-address-form');
    if (form) {
        form.style.display = 'none';
        form.reset();
    }
}

// Delete address
function deleteAddress(addressId) {
    if (!currentUser) return;
    
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex].addresses = users[userIndex].addresses.filter(addr => addr.id !== addressId);
        currentUser.addresses = currentUser.addresses.filter(addr => addr.id !== addressId);
        
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        loadUserAddresses();
        showNotification('მისამართი წაიშალა', 'success');
    }
}

// Delete account
function deleteAccount() {
    if (confirm('ნამდვილად გსურთ ანგარიშის წაშლა? ეს მოქმედება შეუქცევადია!')) {
        if (deleteUserAccount()) {
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }
    }
}

// Initialize authentication when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
});

// Export functions
window.Auth = {
    registerUser,
    loginUser,
    logoutUser,
    isLoggedIn,
    getCurrentUser,
    updateUserProfile,
    changePassword,
    addAddress,
    deleteUserAccount,
    showProfileSection,
    showAddAddressForm,
    hideAddAddressForm,
    deleteAddress,
    deleteAccount
};