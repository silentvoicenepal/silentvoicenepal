// Import theme toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle Functionality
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
});

// Load news data from localStorage
function loadNewsData() {
    const saved = localStorage.getItem('silentVoiceNepalPosts');
    if (saved) {
        return JSON.parse(saved);
    }
    return [];
}

// Get category from URL
function getCategory() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('cat');
}

// Filter news by category
function filterNewsByCategory(category) {
    const newsData = loadNewsData();
    if (!category) return newsData;
    return newsData.filter(news => news.category.toLowerCase() === category.toLowerCase());
}

// Sort news by date
function sortNewsByDate(newsArray, order) {
    if (order === 'newest') {
        return [...newsArray].sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (order === 'oldest') {
        return [...newsArray].sort((a, b) => new Date(a.date) - new Date(b.date));
    }
    return newsArray;
}

// Function to render news cards
function renderNewsCards(data) {
    const container = document.getElementById('news-grid');
    if (!container) return;
    
    if (data.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:40px;">No news found in this category.</p>';
        return;
    }
    
    container.innerHTML = data.map(news => `
        <article class="news-card">
            <img src="${news.image}" alt="${news.title}" class="news-image">
            <div class="news-content">
                <div class="news-meta">
                    <span>${news.category}</span>
                    <span>${news.date}</span>
                </div>
                <h3>${news.title}</h3>
                <p class="news-excerpt">${news.excerpt}</p>
                <a href="post.html?id=${news.id}" class="read-more">Read More</a>
            </div>
        </article>
    `).join('');
}

// Update active navigation link
function updateActiveNav(category) {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(`cat=${category}`)) {
            link.classList.add('active');
        }
    });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load site settings
    const settings = JSON.parse(localStorage.getItem('siteSettings') || '{}');
    
    // Display banner if exists
    if (settings.banner) {
        document.getElementById('website-banner-container').innerHTML = `
            <div style="width:100%; overflow:hidden; max-height:300px;">
                <img src="${settings.banner}" alt="Website Banner" style="width:100%; object-fit:cover;">
            </div>
        `;
    }
    
    // Display profile picture in footer if exists
    if (settings.profilePicture) {
        document.getElementById('profile-picture-container').innerHTML = `
            <img src="${settings.profilePicture}" alt="Profile Picture" style="width:150px; height:150px; border-radius:50%; border:4px solid var(--primary-color); object-fit:cover; box-shadow:0 4px 10px rgba(0,0,0,0.2);">
        `;
    }
    
    const category = getCategory();
    const filteredNews = filterNewsByCategory(category);
    
    // Update page title and navigation
    if (category) {
        document.querySelector('.section-title').textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} News`;
        updateActiveNav(category);
    } else {
        document.querySelector('.section-title').textContent = 'All News';
    }
    
    // Render news
    renderNewsCards(filteredNews);
    
    // Set up date filter
    const dateFilter = document.getElementById('date-filter');
    if (dateFilter) {
        dateFilter.addEventListener('change', function() {
            const sortedNews = sortNewsByDate(filteredNews, this.value);
            renderNewsCards(sortedNews);
        });
    }
});
