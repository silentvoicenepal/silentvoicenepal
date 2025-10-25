// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference or respect OS preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }

    // Toggle theme and save preference
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
    
    // Handle login form submission
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Admin accounts list
            const admins = [
                { username: 'dhanrajsah', password: 'Dhanuu@8591', name: 'Dhanraj Sah' },
                { username: 'heena', password: 'heena@#1878', name: 'Heena' }
            ];
            
            // Check if credentials match any admin account
            const validAdmin = admins.find(admin => 
                admin.username === username && admin.password === password
            );
            
            if (validAdmin) {
                // Save logged in admin info
                localStorage.setItem('loggedInAdmin', JSON.stringify({
                    username: validAdmin.username,
                    name: validAdmin.name,
                    loginTime: new Date().toISOString()
                }));
                
                alert(`Welcome ${validAdmin.name}! Redirecting to dashboard...`);
                window.location.href = 'dashboard.html';
            } else {
                // Failed login
                alert('Invalid username or password. Please try again.');
            }
        });
    }
});