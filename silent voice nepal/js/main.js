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

// Load news data from localStorage or use defaults
function loadNewsData() {
    const saved = localStorage.getItem('silentVoiceNepalPosts');
    if (saved) {
        return JSON.parse(saved);
    }
    
    // Default sample data - will be used if no posts in localStorage
    return [];
}

// Load news data
const newsData = loadNewsData();

// Trending posts (based on likes/shares)
const trendingData = newsData.slice(0, 3);

// Function to render news cards
function renderNewsCards(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (data.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:40px;">No news posts yet. Please add posts from the admin panel!</p>';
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

// Function to render trending cards
function renderTrendingCards(data, containerClass) {
    const containers = document.querySelectorAll(`.${containerClass}`);
    if (containers.length === 0) return;
    
    if (data.length === 0) {
        containers.forEach(container => {
            container.innerHTML = '<p>No trending posts yet.</p>';
        });
        return;
    }
    
    const html = data.map(news => `
        <div class="trending-card">
            <img src="${news.image}" alt="${news.title}">
            <div class="trending-content">
                <div class="trending-meta">
                    <span>${news.category}</span>
                    <span>${news.date}</span>
                </div>
                <h3>${news.title}</h3>
            </div>
        </div>
    `).join('');
    
    containers.forEach(container => {
        container.innerHTML = html;
    });
}

// Render news when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Load site settings (banner and profile picture)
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
    
    // Reload data in case it was updated
    const currentNews = loadNewsData();
    
    // Display featured post (latest post)
    if (currentNews.length > 0) {
        const latestPost = currentNews[0];
        displayFeaturedPost(latestPost);
        updateBreakingNews(currentNews.slice(0, 5));
    }
    
    renderNewsCards(currentNews, 'news-grid');
    renderTrendingCards(currentNews.slice(0, 3), 'trending-posts');
    
    // Handle newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email) {
                alert(`Thank you for subscribing with ${email}! You'll receive updates from Silent Voice Nepal.`);
                emailInput.value = '';
            }
        });
    }
});

// Display featured post
function displayFeaturedPost(post) {
    const featuredSection = document.getElementById('featured-post-section');
    if (!post) {
        featuredSection.style.display = 'none';
        return;
    }
    
    featuredSection.style.display = 'block';
    document.getElementById('featured-img').src = post.image;
    document.getElementById('featured-img').alt = post.title;
    document.getElementById('featured-category').textContent = post.category;
    document.getElementById('featured-title').textContent = post.title;
    document.getElementById('featured-excerpt').textContent = post.excerpt;
    document.getElementById('featured-author').innerHTML = `<i class="fas fa-user"></i> ${post.author}`;
    document.getElementById('featured-date').innerHTML = `<i class="fas fa-calendar"></i> ${post.date}`;
    document.getElementById('featured-btn').href = `post.html?id=${post.id}`;
}

// Update breaking news ticker
function updateBreakingNews(posts) {
    const ticker = document.getElementById('breaking-news-ticker');
    if (!posts || posts.length === 0) {
        ticker.textContent = 'No news available at the moment';
        return;
    }
    
    const newsText = posts.map(post => post.title).join(' | ');
    ticker.textContent = newsText;
}

// Category page functionality
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Filter news by category
function filterNewsByCategory(category) {
    const currentNews = loadNewsData();
    if (!category) return currentNews;
    return currentNews.filter(news => news.category.toLowerCase() === category.toLowerCase());
}

// Render category page
function renderCategoryPage() {
    const category = getQueryParam('cat');
    if (!category) return;
    
    const filteredNews = filterNewsByCategory(category);
    document.querySelector('.section-title').textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} News`;
    renderNewsCards(filteredNews, 'news-grid');
}
