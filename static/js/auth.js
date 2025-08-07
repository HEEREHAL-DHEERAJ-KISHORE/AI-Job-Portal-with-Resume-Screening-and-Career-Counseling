// Authentication JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Login form handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Registration form handling
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
    }

    // Password toggle functionality
    const togglePassword = document.getElementById('togglePassword');
    if (togglePassword) {
        togglePassword.addEventListener('click', togglePasswordVisibility);
    }

    // Logout button handling
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
});

// Handle login form submission
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    try {
        showLoading('Signing in...');
        
        // Check if user exists in localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email);
        
        if (!user) {
            showError('User not found. Please register first.');
            return;
        }
        
        // For demo purposes, accept any password (in real app, you'd verify password)
        console.log('User found:', user);
        
        // Store current user session
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        showSuccess('Login successful! Redirecting...');
        
        // Redirect to appropriate dashboard based on user type
        setTimeout(() => {
            if (user.userType === 'employer') {
                window.location.href = '/employer_dashboard';
            } else {
                window.location.href = '/dashboard';
            }
        }, 1500);
        
    } catch (error) {
        console.error('Login error:', error);
        showError('An error occurred during login. Please try again.');
    }
}

// Handle registration form submission
async function handleRegistration(e) {
    e.preventDefault();
    
    console.log('Registration form submitted');
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const userType = document.querySelector('input[name="userType"]:checked').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    console.log('Form data:', { firstName, lastName, email, userType, agreeTerms });
    
    // Validation
    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }
    
    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }
    
    if (!agreeTerms) {
        showError('Please agree to the terms and conditions');
        return;
    }
    
    try {
        showLoading('Creating account...');
        
        // Simulate account creation (remove Firebase dependency)
        console.log('Creating account without Firebase...');
        
        // Store user data in localStorage for demo purposes
        const userData = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            userType: userType,
            createdAt: new Date().toISOString(),
            id: Date.now().toString()
        };
        
        // Store in localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));
        
        console.log('User data stored locally:', userData);
        
        showSuccess('Account created successfully! Redirecting to dashboard...');
        
        // Redirect to appropriate dashboard based on user type
        setTimeout(() => {
            if (userType === 'employer') {
                window.location.href = '/employer_dashboard';
            } else {
                window.location.href = '/dashboard';
            }
        }, 1500);
        
    } catch (error) {
        console.error('Registration error:', error);
        showError('An error occurred while creating your account. Please try again.');
    }
}

// Handle logout
function handleLogout() {
    try {
        // Remove current user from localStorage
        localStorage.removeItem('currentUser');
        showSuccess('Logged out successfully');
        setTimeout(() => {
            window.location.href = '/';
        }, 1000);
    } catch (error) {
        console.error('Logout error:', error);
        showError('Error logging out');
    }
}

// Toggle password visibility
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('togglePassword');
    const icon = toggleBtn.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Show loading message
function showLoading(message) {
    const alertContainer = document.getElementById('alertContainer');
    if (alertContainer) {
        alertContainer.innerHTML = `
            <div class="alert alert-info alert-dismissible fade show" role="alert">
                <div class="d-flex align-items-center">
                    <div class="spinner-border spinner-border-sm me-2" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    ${message}
                </div>
            </div>
        `;
    }
}

// Show success message
function showSuccess(message) {
    const alertContainer = document.getElementById('alertContainer');
    if (alertContainer) {
        alertContainer.innerHTML = `
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                <i class="fas fa-check-circle me-2"></i>
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
    }
}

// Show error message
function showError(message) {
    const alertContainer = document.getElementById('alertContainer');
    if (alertContainer) {
        alertContainer.innerHTML = `
            <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <i class="fas fa-exclamation-circle me-2"></i>
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
    }
}

// Get user-friendly error messages
function getErrorMessage(errorCode) {
    const errorMessages = {
        'auth/user-not-found': 'No account found with this email address',
        'auth/wrong-password': 'Incorrect password',
        'auth/invalid-email': 'Invalid email address',
        'auth/weak-password': 'Password is too weak',
        'auth/email-already-in-use': 'An account with this email already exists',
        'auth/too-many-requests': 'Too many failed attempts. Please try again later',
        'auth/network-request-failed': 'Network error. Please check your connection',
        'auth/user-disabled': 'This account has been disabled',
        'auth/operation-not-allowed': 'This operation is not allowed',
        'auth/invalid-credential': 'Invalid credentials'
    };
    
    return errorMessages[errorCode] || 'An error occurred. Please try again';
}

// Password strength checker
function checkPasswordStrength(password) {
    let strength = 0;
    let feedback = [];
    
    if (password.length >= 8) strength++;
    else feedback.push('At least 8 characters');
    
    if (/[a-z]/.test(password)) strength++;
    else feedback.push('At least one lowercase letter');
    
    if (/[A-Z]/.test(password)) strength++;
    else feedback.push('At least one uppercase letter');
    
    if (/[0-9]/.test(password)) strength++;
    else feedback.push('At least one number');
    
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    else feedback.push('At least one special character');
    
    return {
        strength: strength,
        maxStrength: 5,
        feedback: feedback
    };
}

// Real-time password strength indicator
function updatePasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthIndicator = document.getElementById('passwordStrength');
    
    if (passwordInput && strengthIndicator) {
        passwordInput.addEventListener('input', function() {
            const strength = checkPasswordStrength(this.value);
            const percentage = (strength.strength / strength.maxStrength) * 100;
            
            let strengthClass = 'danger';
            let strengthText = 'Very Weak';
            
            if (percentage >= 80) {
                strengthClass = 'success';
                strengthText = 'Strong';
            } else if (percentage >= 60) {
                strengthClass = 'warning';
                strengthText = 'Good';
            } else if (percentage >= 40) {
                strengthClass = 'info';
                strengthText = 'Fair';
            }
            
            strengthIndicator.innerHTML = `
                <div class="progress mb-2" style="height: 8px;">
                    <div class="progress-bar bg-${strengthClass}" style="width: ${percentage}%"></div>
                </div>
                <small class="text-${strengthClass}">${strengthText}</small>
                ${strength.feedback.length > 0 ? `<small class="text-muted d-block">${strength.feedback.join(', ')}</small>` : ''}
            `;
        });
    }
}

// Initialize password strength checker
document.addEventListener('DOMContentLoaded', function() {
    updatePasswordStrength();
}); 