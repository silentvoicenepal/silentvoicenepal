// Import theme toggle functionality
// In a real implementation, this would be modularized properly

// Theme Toggle
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }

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

// Load post data from localStorage
function loadPostData() {
    const saved = localStorage.getItem('silentVoiceNepalPosts');
    if (saved) {
        return JSON.parse(saved);
    }
    return [];
}

// Get post ID from URL
function getPostId() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id'));
}

// Get post by ID
function getPost(id) {
    const posts = loadPostData();
    return posts.find(p => p.id == id);
}

// Display post content
function displayPost(post) {
    if (!post) {
        document.querySelector('.post-detail').innerHTML = '<h2>Post not found</h2><p>The requested post could not be found. It may have been deleted.</p>';
        return;
    }
    
    document.getElementById('post-title').textContent = post.title;
    document.getElementById('post-author').textContent = `By ${post.author}`;
    document.getElementById('post-date').textContent = post.date;
    document.getElementById('post-category').textContent = post.category;
    document.getElementById('post-img').src = post.image;
    document.getElementById('post-img').alt = post.title;
    document.getElementById('post-content').innerHTML = post.content;
    
    // Display video if available
    if (post.video) {
        document.getElementById('post-video-container').innerHTML = `
            <video controls style="width:100%; max-width:800px; border-radius:8px;">
                <source src="${post.video}" type="video/mp4">
                Your browser does not support the video tag.
            </video>
        `;
    }
    
    // Update action counts
    document.getElementById('like-count').textContent = post.likes || 0;
    document.getElementById('dislike-count').textContent = post.dislikes || 0;
    document.getElementById('comment-count').textContent = 0;
    document.getElementById('total-comments').textContent = 0;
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
    
    const postId = getPostId();
    const post = getPost(postId);
    
    displayPost(post);
    
    // Set up event listeners for action buttons
    document.getElementById('like-btn').addEventListener('click', function() {
        // Get current post
        const postId = getPostId();
        const posts = loadPostData();
        const postIndex = posts.findIndex(p => p.id == postId);
        
        if (postIndex !== -1) {
            // Increment like count
            posts[postIndex].likes = (posts[postIndex].likes || 0) + 1;
            
            // Save updated posts
            localStorage.setItem('silentVoiceNepalPosts', JSON.stringify(posts));
            
            // Update UI
            document.getElementById('like-count').textContent = posts[postIndex].likes;
            
            alert('Thank you for liking this post!');
        }
    });
    
    document.getElementById('dislike-btn').addEventListener('click', function() {
        // Get current post
        const postId = getPostId();
        const posts = loadPostData();
        const postIndex = posts.findIndex(p => p.id == postId);
        
        if (postIndex !== -1) {
            // Increment dislike count
            posts[postIndex].dislikes = (posts[postIndex].dislikes || 0) + 1;
            
            // Save updated posts
            localStorage.setItem('silentVoiceNepalPosts', JSON.stringify(posts));
            
            // Update UI
            document.getElementById('dislike-count').textContent = posts[postIndex].dislikes;
            
            alert('Thank you for your feedback!');
        }
    });
    
    document.getElementById('share-btn').addEventListener('click', function() {
        if (navigator.share) {
            navigator.share({
                title: post.title,
                text: post.excerpt || 'Check out this article',
                url: window.location.href
            }).catch(console.error);
        } else {
            // Fallback for browsers that don't support Web Share API
            alert('Sharing options would appear here in a real application.');
        }
    });
    
    // Set up social share buttons
    document.getElementById('fb-share').addEventListener('click', function(e) {
        e.preventDefault();
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(post.title);
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&t=${title}`, '_blank');
    });
    
    document.getElementById('twitter-share').addEventListener('click', function(e) {
        e.preventDefault();
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(post.title);
        window.open(`https://twitter.com/intent/tweet?text=${title}&url=${url}`, '_blank');
    });
    
    document.getElementById('whatsapp-share').addEventListener('click', function(e) {
        e.preventDefault();
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(post.title);
        window.open(`https://wa.me/?text=${title}%20${url}`, '_blank');
    });
    
    // Set up comment form
    const commentForm = document.getElementById('comment-form');
    commentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const textarea = commentForm.querySelector('textarea');
        if (textarea.value.trim()) {
            // In a real app, this would save to a database
            alert('Comment submitted! In a real application, this would be saved to the database.');
            textarea.value = '';
            
            // Update comment count
            const currentCount = parseInt(document.getElementById('comment-count').textContent) || 0;
            document.getElementById('comment-count').textContent = currentCount + 1;
            document.getElementById('total-comments').textContent = currentCount + 1;
        }
    });
});

// Sample post data (in a real app, this would come from a database)
const postData = [
    {
        id: 1,
        title: "Government Announces New Education Policy for 2025",
        content: `<p>In a landmark decision aimed at transforming Nepal's educational landscape, the government has unveiled a comprehensive education policy for 2025. The new policy focuses on digital literacy, vocational training, and inclusive education for all.</p>
        
        <p>The policy introduces several key initiatives including free digital devices for students in public schools, mandatory coding classes from grade 5 onwards, and increased funding for rural schools. Minister of Education Dr. Sunita Sharma emphasized that these changes are crucial for preparing Nepali youth for the global economy.</p>
        
        <p>"We recognize that education is the cornerstone of national development," said Dr. Sharma during the policy announcement. "This new framework ensures that every child, regardless of their geographical location or economic background, has access to quality education."</p>
        
        <p>The policy also addresses teacher training, with a commitment to professional development programs for educators across the country. Additionally, partnerships with international institutions will bring advanced curricula to Nepali classrooms.</p>
        
        <p>Implementation of the policy will begin in January 2025, with pilot programs launching in select districts. The full rollout is expected to be completed by 2027. Education experts have praised the initiative, calling it one of the most progressive policies in decades.</p>`,
        category: "Education",
        author: "Ram Thapa",
        date: "2025-10-20",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600&q=80",
        likes: 42,
        dislikes: 3,
        shares: 18
    },
    {
        id: 2,
        title: "Nepal Wins International Cricket Tournament",
        content: `<p>In a historic moment for Nepali sports, the national cricket team has claimed victory in the South Asian Cricket Championship, defeating India in a thrilling final match. The win marks Nepal's first major international cricket trophy.</p>
        
        <p>The match, held at the Tribhuvan University International Cricket Ground in Kirtipur, saw Nepal chase down a target of 278 runs with just two balls to spare. Captain Sandeep Lamichhane led from the front with a magnificent century, scoring 112 off 98 balls.</p>
        
        <p>"This victory belongs to every Nepali citizen," said captain Lamichhane after the match. "Our players showed tremendous heart and determination throughout the tournament. We believed in ourselves and executed our plans perfectly."</p>
        
        <p>Bowler Aasif Sheikh was named Player of the Match for his exceptional performance in the final, taking 4 wickets for 28 runs. His spell in the death overs proved decisive in restricting India's total.</p>
        
        <p>The victory has sparked celebrations across the nation, with fans taking to the streets in major cities. Prime Minister Pushpa Kamal Dahal congratulated the team, announcing a cash reward and promising better facilities for cricket development in Nepal.</p>
        
        <p>Nepal's journey in the tournament was remarkable, having defeated Pakistan and Sri Lanka in earlier matches before facing India in the final. The team's success is expected to boost cricket's popularity in the country significantly.</p>`,
        category: "Sports",
        author: "Sita Rai",
        date: "2025-10-18",
        image: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600&q=80",
        likes: 128,
        dislikes: 2,
        shares: 87
    },
    {
        id: 3,
        title: "Tech Startup Ecosystem Flourishes in Kathmandu",
        content: `<p>Kathmandu is rapidly emerging as a vibrant technology hub, with a growing number of startups attracting significant domestic and international investment. The city's tech ecosystem has seen a 40% increase in new ventures this year alone.</p>
        
        <p>Several factors contribute to this growth, including improved internet infrastructure, government incentives, and a young, tech-savvy population. The establishment of dedicated co-working spaces and incubators has created collaborative environments for entrepreneurs.</p>
        
        <p>"We've seen unprecedented interest from venture capitalists in Nepali startups," said Anil KC, founder of Himalayan Tech Hub. "The combination of innovative ideas and cost-effective development makes Nepal an attractive destination for tech investments."</p>
        
        <p>Notable success stories include PathTech, which recently secured $2 million in Series A funding, and EcoDelivery, a sustainable logistics platform that has expanded to five additional countries. Both companies were founded by young entrepreneurs who studied abroad and returned to Nepal to build their businesses.</p>
        
        <p>The government's Digital Nepal Framework has played a crucial role in supporting this growth. Initiatives such as tax breaks for tech companies, streamlined business registration processes, and investment in digital infrastructure have created a favorable environment for innovation.</p>
        
        <p>Major international companies including Microsoft and Google have established partnerships with local universities to develop talent pipelines. These collaborations are expected to further strengthen the ecosystem and attract more global attention to Nepal's tech sector.</p>`,
        category: "Technology",
        author: "Krishna Gurung",
        date: "2025-10-15",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600&q=80",
        likes: 35,
        dislikes: 1,
        shares: 22
    },
    {
        id: 4,
        title: "Traditional Music Festival Celebrates Cultural Heritage",
        content: `<p>The annual Himalayan Folk Music Festival concluded yesterday in Pokhara, bringing together artists from across Nepal to celebrate the rich diversity of traditional Nepali music. The four-day event attracted over 15,000 attendees and featured performances from more than 50 musical groups.</p>
        
        <p>Held at the scenic Phewa Lake shore, the festival showcased various musical traditions including Tamang Selo, Newari folk songs, Gurung dohori, and Madhesi folk music. Each performance highlighted the unique cultural heritage of different ethnic communities in Nepal.</p>
        
        <p>Festival organizer Maya Lama expressed satisfaction with the turnout and cultural exchange. "This festival serves as a reminder of our rich musical heritage and the importance of preserving traditional art forms for future generations," she said.</p>
        
        <p>Special recognition was given to elderly musicians who have dedicated their lives to keeping traditional songs alive. Master musician Nar Bahadur Rana, 78, received the Lifetime Achievement Award for his contributions to preserving Gurung folk music.</p>
        
        <p>The festival also included workshops where younger musicians learned traditional instruments such as the madal, sarangi, and flute from master craftsmen. These sessions aimed to ensure the continuation of traditional music-making techniques.</p>
        
        <p>Plans are already underway for next year's festival, with organizers hoping to expand participation and introduce international audiences to Nepal's diverse musical traditions. Several foreign ethnomusicologists attended this year's event, expressing interest in collaborative research projects.</p>`,
        category: "Entertainment",
        author: "Priya Shah",
        date: "2025-10-12",
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600&q=80",
        likes: 28,
        dislikes: 0,
        shares: 15
    },
    {
        id: 5,
        title: "New Infrastructure Projects to Connect Remote Areas",
        content: `<p>The Government of Nepal has approved a comprehensive infrastructure development plan aimed at connecting remote mountainous regions with major urban centers. The multi-billion-dollar initiative includes construction of roads, bridges, and telecommunication towers.</p>
        
        <p>Transportation Minister Sherdan Rai announced that the first phase of the project will focus on completing the remaining sections of the Prithvi Highway extension and constructing new suspension bridges in the Gandaki Province. These improvements are expected to reduce travel times and improve access to healthcare and education.</p>
        
        <p>"Connectivity is essential for national integration and economic development," Minister Rai stated. "These projects will transform the lives of people living in remote areas by providing better access to markets, services, and opportunities."</p>
        
        <p>The telecommunications component of the project involves installing high-speed internet infrastructure in previously underserved regions. This will enable digital services, online education, and e-commerce opportunities for rural communities.</p>
        
        <p>Funding for the initiative comes from a combination of government budgets, international development grants, and public-private partnerships. The World Bank and Asian Development Bank have committed financial support for several key components.</p>
        
        <p>Environmental considerations are integral to the project design, with measures to minimize ecological impact and preserve local biodiversity. Community consultations have been conducted to ensure that the developments meet local needs and respect cultural sensitivities.</p>`,
        category: "National",
        author: "Bikash KC",
        date: "2025-10-10",
        image: "https://images.unsplash.com/photo-1589652717521-10c0d092dea9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600&q=80",
        likes: 56,
        dislikes: 4,
        shares: 31
    },
    {
        id: 6,
        title: "Scholarship Program Launched for Underprivileged Students",
        content: `<p>The Ministry of Education has launched the Bright Future Scholarship Program to provide educational opportunities for students from economically disadvantaged backgrounds. The initiative aims to support 10,000 students annually with tuition fees, books, and monthly allowances.</p>
        
        <p>Eligibility criteria include family income below NPR 30,000 per month, academic merit, and recommendation from local authorities. Priority is given to students from marginalized communities, including Dalits, Janajatis, and Madhesis.</p>
        
        <p>Education Minister Dr. Sunita Sharma emphasized the program's transformative potential. "Education is the great equalizer in society. This scholarship program ensures that financial circumstances do not prevent talented students from pursuing their dreams," she said during the launch ceremony.</p>
        
        <p>The scholarship covers expenses for school education up to grade 12 and higher education in technical and professional fields. Recipients also receive mentorship support and career counseling to maximize their potential.</p>
        
        <p>Private corporations and philanthropic organizations have contributed to the fund, with commitments totaling NPR 500 million for the first year. Companies including Nepal Telecom, Nabil Bank, and Himalayan Distillery have pledged ongoing support.</p>
        
        <p>Applications opened this week through an online portal, with the first batch of scholarships to be awarded by December. The ministry expects the program to significantly improve enrollment and retention rates in schools serving underprivileged communities.</p>`,
        category: "Education",
        author: "Anjali Magar",
        date: "2025-10-05",
        image: "https://images.unsplash.com/photo-1560780552-ba54683cb263?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600&q=80",
        likes: 67,
        dislikes: 1,
        shares: 42
    },
    {
        id: 7,
        title: "Silent Voice Nepal Launches New Platform",
        content: `<p>Today marks a significant milestone for journalism and youth engagement in Nepal as Silent Voice Nepal officially launches its digital platform. This innovative news website is designed to amplify the voices of young Nepalis and share stories that matter to communities across the nation.</p>
        
        <p>"Silent Voice Nepal is more than just a news website," says founder Dhanraj Sah. "It's a platform dedicated to informing, inspiring, and connecting communities by giving voice to stories that often go unheard. We believe in the power of youth perspectives and grassroots journalism."</p>
        
        <p>The platform features several key sections including National news, Sports, Education, Entertainment, and Technology. Each category is carefully curated to provide readers with comprehensive coverage of events and developments across Nepal.</p>
        
        <p>What sets Silent Voice Nepal apart is its commitment to accessibility and user engagement. The website features a modern, responsive design that works seamlessly across all devices, from desktop computers to mobile phones. A dark mode option ensures comfortable reading at any time of day.</p>
        
        <p>"We wanted to create a platform that reflects the values and aspirations of young Nepal," Dhanraj explains. "That's why we've included interactive features like commenting, sharing, and community discussions. This isn't just about broadcasting news—it's about creating conversations."</p>
        
        <p>The platform also includes robust social media integration, making it easy for readers to share important stories on Facebook and Instagram. With Nepal's growing digital population, Silent Voice Nepal aims to reach audiences where they already spend their time online.</p>
        
        <p>Looking ahead, the team plans to expand coverage, introduce multimedia content including videos and podcasts, and develop partnerships with citizen journalists across Nepal. The goal is to create a truly nationwide platform that represents all regions and communities.</p>
        
        <p>"This is just the beginning," Dhanraj concludes. "We invite everyone to join us on this journey. Read our stories, share your perspectives, and help us build a platform that truly represents the voice of Nepal."</p>
        
        <p>Silent Voice Nepal is now live and accessible at silentvoicenepal.com. Readers can follow updates on Facebook at facebook.com/silentvoicenepal and Instagram at instagram.com/silentvoicenepal, or contact the team at silentvoice.np@gmail.com.</p>`,
        category: "Technology",
        author: "Dhanraj Sah",
        date: "2025-10-24",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600&q=80",
        likes: 0,
        dislikes: 0,
        shares: 0
    }
];

// Sample comments data
const commentsData = {
    1: [
        { id: 1, author: "Suman Karki", content: "This is a great initiative for our education system!", date: "2025-10-21", replies: [] },
        { id: 2, author: "Prakash Thapa", content: "Hope this policy gets implemented effectively.", date: "2025-10-20", replies: [
            { id: 3, author: "Gita Rai", content: "Absolutely agree. Implementation is key.", date: "2025-10-21" }
        ]}
    ],
    2: [
        { id: 1, author: "Rajan Gurung", content: "What an incredible victory! So proud of our team.", date: "2025-10-19", replies: [] },
        { id: 2, author: "Sunita Basnet", content: "Captain Lamichhane played brilliantly!", date: "2025-10-18", replies: [] }
    ]
};
