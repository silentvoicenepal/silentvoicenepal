// Posts Management System using Firebase
class PostsManager {
    constructor() {
        this.currentEditId = null;
    }
    
    // Add new post to Firebase
    async addPost(postData) {
        try {
            const newPostRef = database.ref('posts').push();
            const newPost = {
                id: newPostRef.key,
                ...postData,
                likes: 0,
                dislikes: 0,
                shares: 0,
                createdAt: firebase.database.ServerValue.TIMESTAMP
            };
            await newPostRef.set(newPost);
            return newPost;
        } catch (error) {
            console.error('Error adding post:', error);
            throw error;
        }
    }
    
    // Update post in Firebase
    async updatePost(id, postData) {
        try {
            await database.ref(`posts/${id}`).update(postData);
            return { id, ...postData };
        } catch (error) {
            console.error('Error updating post:', error);
            throw error;
        }
    }
    
    // Delete post from Firebase
    async deletePost(id) {
        try {
            await database.ref(`posts/${id}`).remove();
        } catch (error) {
            console.error('Error deleting post:', error);
            throw error;
        }
    }
    
    // Get all posts from Firebase
    async getAllPosts() {
        try {
            const snapshot = await database.ref('posts').orderByChild('createdAt').once('value');
            const posts = [];
            snapshot.forEach(childSnapshot => {
                posts.unshift(childSnapshot.val());
            });
            return posts;
        } catch (error) {
            console.error('Error loading posts:', error);
            return [];
        }
    }
    
    // Get post by ID from Firebase
    async getPost(id) {
        try {
            const snapshot = await database.ref(`posts/${id}`).once('value');
            return snapshot.val();
        } catch (error) {
            console.error('Error getting post:', error);
            return null;
        }
    }
}

// Initialize Posts Manager
const postsManager = new PostsManager();

// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const loggedInAdmin = JSON.parse(localStorage.getItem('loggedInAdmin') || 'null');
    if (!loggedInAdmin) {
        alert('Please login first!');
        window.location.href = 'login.html';
        return;
    }
    
    // Display logged in admin name
    const dashboardHeader = document.querySelector('.dashboard-header h1');
    if (dashboardHeader && loggedInAdmin.name) {
        dashboardHeader.textContent = `Admin Dashboard - Welcome, ${loggedInAdmin.name}!`;
    }
    
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }

    // Toggle theme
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
    
    // Logout functionality
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('loggedInAdmin');
                alert('Logged out successfully!');
                window.location.href = 'login.html';
            }
        });
    }
    
    // Navigation between dashboard sections
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const sections = document.querySelectorAll('.dashboard-main > section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            sections.forEach(section => section.classList.add('hidden'));
            
            const sectionId = this.getAttribute('data-section') + '-section';
            document.getElementById(sectionId).classList.remove('hidden');
            
            // Refresh posts list when viewing posts section
            if (sectionId === 'posts-section') {
                renderPostsList();
            }
        });
    });
    
    // Render posts list in dashboard
    function renderPostsList() {
        const tbody = document.querySelector('#posts-section table tbody');
        if (!tbody) return;
        
        const posts = postsManager.getAllPosts();
        
        if (posts.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5">No posts yet. Click "Add New Post" to create one!</td></tr>';
            return;
        }
        
        tbody.innerHTML = posts.map(post => `
            <tr>
                <td>${post.title}</td>
                <td>${post.category}</td>
                <td>${post.author}</td>
                <td>${post.date}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="editPost(${post.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="deletePost(${post.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }
    
    // Make functions global
    window.editPost = function(id) {
        const post = postsManager.getPost(id);
        if (!post) return;
        
        postsManager.currentEditId = id;
        document.getElementById('form-title').textContent = 'Edit Post';
        document.getElementById('post-title').value = post.title;
        document.getElementById('post-category').value = post.category.toLowerCase();
        document.getElementById('post-author').value = post.author;
        document.getElementById('post-image').value = post.image || '';
        document.getElementById('post-video').value = post.video || '';
        document.getElementById('post-excerpt').value = post.excerpt;
        document.getElementById('post-content').value = post.content;
        
        // Show preview if image exists
        if (post.image) {
            document.getElementById('image-preview').innerHTML = `<img src="${post.image}" style="max-width:200px; border-radius:4px;">`;
        }
        if (post.video) {
            document.getElementById('video-preview').innerHTML = `<video src="${post.video}" style="max-width:300px; border-radius:4px;" controls></video>`;
        }
        
        document.getElementById('post-form-container').classList.remove('hidden');
    };
    
    window.deletePost = function(id) {
        if (confirm('Are you sure you want to delete this post?')) {
            postsManager.deletePost(id);
            renderPostsList();
            alert('Post deleted successfully!');
        }
    };
    
    // Manage Posts functionality
    const addPostBtn = document.getElementById('add-post-btn');
    const postFormContainer = document.getElementById('post-form-container');
    const cancelPostBtn = document.getElementById('cancel-post-btn');
    const postForm = document.getElementById('post-form');
    
    // Handle image file upload
    const imageFileInput = document.getElementById('post-image-file');
    const imagePreview = document.getElementById('image-preview');
    let selectedImageData = null;
    
    if (imageFileInput) {
        imageFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    selectedImageData = event.target.result;
                    imagePreview.innerHTML = `<img src="${selectedImageData}" style="max-width:200px; border-radius:4px;">`;
                    // Clear URL input when file is selected
                    document.getElementById('post-image').value = '';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Handle video file upload
    const videoFileInput = document.getElementById('post-video-file');
    const videoPreview = document.getElementById('video-preview');
    let selectedVideoData = null;
    
    if (videoFileInput) {
        videoFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Check file size (max 10MB for videos)
                if (file.size > 10 * 1024 * 1024) {
                    alert('Video file is too large. Maximum size is 10MB.');
                    videoFileInput.value = '';
                    return;
                }
                const reader = new FileReader();
                reader.onload = function(event) {
                    selectedVideoData = event.target.result;
                    videoPreview.innerHTML = `<video src="${selectedVideoData}" style="max-width:300px; border-radius:4px;" controls></video>`;
                    // Clear URL input when file is selected
                    document.getElementById('post-video').value = '';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    if (addPostBtn) {
        addPostBtn.addEventListener('click', function() {
            postsManager.currentEditId = null;
            document.getElementById('form-title').textContent = 'Add New Post';
            postForm.reset();
            selectedImageData = null;
            selectedVideoData = null;
            imagePreview.innerHTML = '';
            videoPreview.innerHTML = '';
            postFormContainer.classList.remove('hidden');
        });
    }
    
    if (cancelPostBtn) {
        cancelPostBtn.addEventListener('click', function() {
            postFormContainer.classList.add('hidden');
            postForm.reset();
            selectedImageData = null;
            selectedVideoData = null;
            imagePreview.innerHTML = '';
            videoPreview.innerHTML = '';
            postsManager.currentEditId = null;
        });
    }
    
    if (postForm) {
        postForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Use uploaded file or URL for image
            const imageUrl = selectedImageData || document.getElementById('post-image').value || 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80';
            
            // Use uploaded file or URL for video (optional)
            const videoUrl = selectedVideoData || document.getElementById('post-video').value || '';
            
            const postData = {
                title: document.getElementById('post-title').value,
                category: document.getElementById('post-category').value.charAt(0).toUpperCase() + document.getElementById('post-category').value.slice(1),
                author: document.getElementById('post-author').value,
                image: imageUrl,
                video: videoUrl,
                excerpt: document.getElementById('post-excerpt').value,
                content: document.getElementById('post-content').value,
                date: new Date().toISOString().split('T')[0]
            };
            
            if (postsManager.currentEditId) {
                postsManager.updatePost(postsManager.currentEditId, postData);
                alert('Post updated successfully!');
            } else {
                postsManager.addPost(postData);
                alert('Post added successfully!');
            }
            
            postFormContainer.classList.add('hidden');
            postForm.reset();
            selectedImageData = null;
            selectedVideoData = null;
            imagePreview.innerHTML = '';
            videoPreview.innerHTML = '';
            postsManager.currentEditId = null;
            renderPostsList();
        });
    }
    
    // Initial render
    renderPostsList();
    
    // Settings form with profile picture and banner
    const settingsForm = document.getElementById('settings-form');
    
    // Load saved settings
    function loadSettings() {
        const settings = JSON.parse(localStorage.getItem('siteSettings') || '{}');
        if (settings.logo) {
            document.getElementById('logo-preview').innerHTML = `<img src="${settings.logo}" style="max-width:150px; border-radius:4px;">`;
        }
        if (settings.profilePicture) {
            document.getElementById('profile-preview').innerHTML = `<img src="${settings.profilePicture}" style="max-width:150px; border-radius:50%; border:3px solid #d90429;">`;
        }
        if (settings.banner) {
            document.getElementById('banner-preview').innerHTML = `<img src="${settings.banner}" style="max-width:400px; border-radius:4px;">`;
        }
    }
    
    // Handle logo upload
    const logoFileInput = document.getElementById('site-logo-file');
    const logoPreview = document.getElementById('logo-preview');
    let selectedLogoData = null;
    
    if (logoFileInput) {
        logoFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    selectedLogoData = event.target.result;
                    logoPreview.innerHTML = `<img src="${selectedLogoData}" style="max-width:150px; border-radius:4px;">`;
                    document.getElementById('site-logo').value = '';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Handle profile picture upload
    const profileFileInput = document.getElementById('profile-picture-file');
    const profilePreview = document.getElementById('profile-preview');
    let selectedProfileData = null;
    
    if (profileFileInput) {
        profileFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    selectedProfileData = event.target.result;
                    profilePreview.innerHTML = `<img src="${selectedProfileData}" style="max-width:150px; border-radius:50%; border:3px solid #d90429;">`;
                    document.getElementById('profile-picture').value = '';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Handle banner upload
    const bannerFileInput = document.getElementById('banner-image-file');
    const bannerPreview = document.getElementById('banner-preview');
    let selectedBannerData = null;
    
    if (bannerFileInput) {
        bannerFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    selectedBannerData = event.target.result;
                    bannerPreview.innerHTML = `<img src="${selectedBannerData}" style="max-width:400px; border-radius:4px;">`;
                    document.getElementById('banner-image').value = '';
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const settings = {
                title: document.getElementById('site-title').value,
                logo: selectedLogoData || document.getElementById('site-logo').value || '',
                profilePicture: selectedProfileData || document.getElementById('profile-picture').value || '',
                banner: selectedBannerData || document.getElementById('banner-image').value || '',
                footerText: document.getElementById('site-footer').value
            };
            
            localStorage.setItem('siteSettings', JSON.stringify(settings));
            alert('Settings saved successfully! Refresh the main website to see changes.');
            
            // Reset file selections
            selectedLogoData = null;
            selectedProfileData = null;
            selectedBannerData = null;
        });
    }
    
    // Load settings on page load
    loadSettings();
});
