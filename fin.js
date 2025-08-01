

//let isLoggedIn = false;
let currentUser = null;
let users = JSON.parse(localStorage.getItem('users')) || []; // Simulated user database

const care = document.querySelector('.care');

// Toggle menu with cross button
document.querySelector('.cross-btn').addEventListener('click', function () {
    const menu = document.getElementById('menu');
    menu.classList.toggle('active');
});

window.addEventListener('click', function (event) {
    const menu = document.getElementById('menu');
    const crossBtn = document.querySelector('.cross-btn');
    if (!menu.contains(event.target) && !crossBtn.contains(event.target) && menu.classList.contains('active')) {
        menu.classList.remove('active');
    }
    if (event.target.classList.contains('modal')) {
        if (event.target.id === 'loginModal' || event.target.id === 'registerModal') {
            const type = event.target.id.replace('Modal', '');
            closeAuthModal(type);
        } else if (event.target.id === 'donationModal') {
            closeModal();
        }
    }
});



function openAuthModal(type) {
    document.getElementById(`${type}Modal`).style.display = 'flex';
    document.getElementById('menu').classList.remove('active');
}

function closeAuthModal(type) {
    const modal = document.getElementById(`${type}Modal`);
    modal.style.display = 'none';
    modal.querySelector('form').reset();
}

function switchAuthModal(from, to) {
    closeAuthModal(from);
    openAuthModal(to);
}

function handleAuth(event, type) {
    event.preventDefault();
    const form = event.target;

    if (type === 'register') {
        const name = form.querySelector('#register-name').value.trim();
        const email = form.querySelector('#register-email').value.trim();
        const password = form.querySelector('#register-password').value.trim();
        const confirm = form.querySelector('#register-confirm').value.trim();

        // // Validation
        // if (name.length < 2) {
        //     alert('Full name must be at least 2 characters long.');
        //     return;
        // }
        // if (!validateEmail(email)) {
        //     alert('Please enter a valid email address.');
        //     return;
        // }
        // if (password.length < 6) {
        //     alert('Password must be at least 6 characters long.');
        //     return;
        // }
        // if (password !== confirm) {
        //     alert('Passwords do not match!');
        //     return;
        // }
        // if (users.some(u => u.email === email)) {
        //     alert('This email is already registered.');
        //     return;
        // }

        // Create new user
        const newUser = {
            name: name,
            email: email,
            password: password, // In production, hash this!
            registeredDate: new Date().toISOString()
        };

        // Save to users array and localStorage
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        currentUser = { name, email };
        isLoggedIn = true;
        updateAuthUI();
        closeAuthModal('register');
        alert('Registration successful! You can now log in or proceed as logged in.');

    } else if (type === 'login') {
        const email = form.querySelector('#login-email').value.trim();
        const password = form.querySelector('#login-password').value.trim();

        // Validation
        // if (!validateEmail(email)) {
        //     alert('Please enter a valid email address.');
        //     return;
        // }
        // if (password.length < 6) {
        //     alert('Password must be at least 6 characters long.');
        //     return;
        // }

        // Check credentials
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            currentUser = { name: user.name, email: user.email };
            isLoggedIn = true;
            updateAuthUI();
            closeAuthModal('login');
            alert('Login successful!');
        } else {
            alert('Invalid email or password.');
        }
    }
}

// // Email validation function
// function validateEmail(email) {
//     const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return re.test(email);
// }

function logout() {
    isLoggedIn = false;
    currentUser = null;
    care.innerHTML = `
        <span style="color: white; padding: 0.5rem 1rem;">Welcome to Care Bridge</span>
    `;
    updateAuthUI();
    alert('Logged out successfully');
}

function updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    if (isLoggedIn) {
        care.innerHTML = `
            <span style="color: white; padding: 0.5rem 1rem;">Welcome, ${currentUser.name || currentUser.email} to Care Bridge</span>
        `;
        authButtons.innerHTML = `
            <span style="color: white; padding: 0.5rem 1rem;">Welcome, ${currentUser.name || currentUser.email}</span>
            <button class="auth-btn" onclick="logout()">Logout</button>
        `;
    } else {
        care.innerHTML = `
            <span style="color: white; padding: 0.5rem 1rem;">Welcome to Care Bridge</span>
        `;
        authButtons.innerHTML = `
            <button class="auth-btn" onclick="openAuthModal('login')">Login</button>
            <button class="auth-btn" onclick="openAuthModal('register')">Register</button>
        `;
    }
}

function openModal(type) {
    if (!isLoggedIn) {
        alert('Please login to make a donation');
        openAuthModal('login');
        return;
    }
    const modal = document.getElementById('donationModal');
    const title = document.getElementById('modalTitle');
    modal.style.display = 'flex';
    document.getElementById('donationForm').style.display = 'block';
    document.getElementById('success-message').style.display = 'none';
    document.getElementById('paymentOptions').style.display = 'none';
    document.getElementById('paymentDetails').style.display = 'none';
    if (currentUser) {
        document.getElementById('name').value = currentUser.name || '';
        document.getElementById('email').value = currentUser.email || '';
    }
    switch (type) {
        case 'education': title.textContent = 'Donate Education Materials'; break;
        case 'food': title.textContent = 'Donate Food'; break;
        case 'clothing': title.textContent = 'Donate Clothing'; break;
        case 'sports': title.textContent = 'Donate Sports Equipment'; break;
    }
}

function submitDonation(event) {
    event.preventDefault();
    if (!isLoggedIn) {
        alert('Please login to submit a donation');
        openAuthModal('login');
        return;
    }
    const successMessage = document.getElementById('success-message');
    const form = document.getElementById('donationForm');
    const paymentOptions = document.getElementById('paymentOptions');
    setTimeout(() => {
        successMessage.style.display = 'block';
        form.style.display = 'none';
        paymentOptions.style.display = 'block';
    }, 1000);
}

function showPaymentDetails(paymentMethod) {
    try {
        const paymentDetailsDiv = document.getElementById('paymentDetails');
        const paymentMethodTitle = document.getElementById('paymentMethodTitle');
        const qrCodeImage = document.getElementById('qrCodeImage');
        const contactName = document.getElementById('contactName');
        const contactPhone = document.getElementById('contactPhone');
        const contactEmail = document.getElementById('contactEmail');
        const additionalInfo = document.getElementById('additionalInfo');

        paymentMethodTitle.textContent = `Payment Details for ${paymentMethod}`;
        paymentDetailsDiv.style.display = 'block';
        document.getElementById('paymentOptions').style.display = 'none';

        let qrCodeSrc, name, phone, email, info;
        switch (paymentMethod) {
            case 'phonepe':
                qrCodeSrc = 'https://example.com/api/phonepe_qr/200/200';
                name = 'PhonePe User';
                phone = '+91-xxxxxxxxxx';
                email = 'phonepe@example.com';
                info = 'Pay via PhonePe';
                break;
            case 'googlepay':
                qrCodeSrc = 'https://example.com/api/googlepay_qr/200/200';
                name = 'Google Pay User';
                phone = '+91-yyyyyyyyyy';
                email = 'googlepay@example.com';
                info = 'Pay via Google Pay';
                break;
            case 'paypal':
                qrCodeSrc = 'https://example.com/api/paypal_qr/200/200';
                name = 'Paypal User';
                phone = '+1-zzzzzzzzzz';
                email = 'paypal@example.com';
                info = 'Pay via Paypal';
                break;
            default:
                console.error(`Unsupported payment method: ${paymentMethod}`);
                return;
        }
        qrCodeImage.src = qrCodeSrc;
        contactName.textContent = name;
        contactPhone.textContent = phone;
        contactEmail.textContent = email;
        additionalInfo.textContent = info;
    } catch (error) {
        console.error('Error in showPaymentDetails:', error);
        alert('An error occurred while displaying payment details.');
    }
}

function backToPaymentOptions() {
    document.getElementById('paymentOptions').style.display = 'block';
    document.getElementById('paymentDetails').style.display = 'none';
}

function closeModal() {
    document.getElementById('donationModal').style.display = 'none';
}

// Initial UI update
updateAuthUI();