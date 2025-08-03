// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Video embedding functionality
function embedVideo() {
    const urlInput = document.getElementById('tiktok-url');
    const url = urlInput.value.trim();
    
    if (!url) {
        showNotification('Please enter a TikTok video URL', 'error');
        return;
    }
    
    // Extract video ID from TikTok URL
    const videoId = extractTikTokVideoId(url);
    if (!videoId) {
        showNotification('Invalid TikTok URL. Please enter a valid TikTok video URL.', 'error');
        return;
    }
    
    // Create embedded video element
    const embeddedVideos = document.getElementById('embedded-videos');
    const videoContainer = document.createElement('div');
    videoContainer.className = 'embedded-video';
    videoContainer.innerHTML = `
        <div class="video-wrapper">
            <iframe 
                src="https://www.tiktok.com/embed/${videoId}" 
                width="100%" 
                height="600" 
                frameborder="0" 
                allowfullscreen>
            </iframe>
        </div>
        <div class="video-info">
            <h4>Embedded TikTok Video</h4>
            <p>Video ID: ${videoId}</p>
            <button class="btn btn-secondary" onclick="removeVideo(this)">Remove Video</button>
        </div>
    `;
    
    embeddedVideos.appendChild(videoContainer);
    urlInput.value = '';
    showNotification('Video embedded successfully!', 'success');
    
    // Add animation
    videoContainer.style.opacity = '0';
    videoContainer.style.transform = 'translateY(20px)';
    setTimeout(() => {
        videoContainer.style.transition = 'all 0.3s ease';
        videoContainer.style.opacity = '1';
        videoContainer.style.transform = 'translateY(0)';
    }, 10);
}

function extractTikTokVideoId(url) {
    // Handle different TikTok URL formats
    const patterns = [
        /tiktok\.com\/@[\w.-]+\/video\/(\d+)/,
        /tiktok\.com\/v\/(\d+)/,
        /vm\.tiktok\.com\/(\w+)/
    ];
    
    for (let pattern of patterns) {
        const match = url.match(pattern);
        if (match) {
            return match[1];
        }
    }
    
    return null;
}

function removeVideo(button) {
    const videoContainer = button.closest('.embedded-video');
    videoContainer.style.opacity = '0';
    videoContainer.style.transform = 'translateY(-20px)';
    setTimeout(() => {
        videoContainer.remove();
        showNotification('Video removed successfully!', 'success');
    }, 300);
}

// Community Post Form Handling
const postForm = document.querySelector('.post-form');
if (postForm) {
    postForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('post-title').value;
        const content = document.getElementById('post-content').value;
        const imageFile = document.getElementById('post-image').files[0];
        
        if (!title || !content) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        // Create new post
        createNewPost(title, content, imageFile);
        
        // Reset form
        this.reset();
        showNotification('Post shared successfully!', 'success');
    });
}

// Create new post function
function createNewPost(title, content, imageFile) {
    const postsFeed = document.querySelector('.posts-feed');
    const newPost = document.createElement('div');
    newPost.className = 'post-card';
    
    const currentTime = new Date();
    const timeAgo = getTimeAgo(currentTime);
    
    let imageHTML = '';
    if (imageFile) {
        const imageUrl = URL.createObjectURL(imageFile);
        imageHTML = `<div class="post-image">
            <img src="${imageUrl}" alt="User uploaded image">
        </div>`;
    }
    
    newPost.innerHTML = `
        <div class="post-header">
            <div class="post-author">
                <div class="author-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="author-info">
                    <h4>You</h4>
                    <span>Just now</span>
                </div>
            </div>
        </div>
        <div class="post-content">
            <h3>${title}</h3>
            <p>${content}</p>
            ${imageHTML}
        </div>
        <div class="post-actions">
            <button class="action-btn like-btn" onclick="toggleLike(this)">
                <i class="fas fa-heart"></i>
                <span>0</span>
            </button>
            <button class="action-btn comment-btn" onclick="toggleComments(this)">
                <i class="fas fa-comment"></i>
                <span>0</span>
            </button>
            <button class="action-btn share-btn">
                <i class="fas fa-share"></i>
            </button>
        </div>
        <div class="comments-section" style="display: none;">
            <div class="comment-form">
                <textarea placeholder="Write a comment..." class="comment-input"></textarea>
                <button onclick="addComment(this)" class="btn btn-primary">Comment</button>
            </div>
        </div>
    `;
    
    // Add new post to the top of the feed
    postsFeed.insertBefore(newPost, postsFeed.firstChild);
    
    // Add animation
    newPost.style.opacity = '0';
    newPost.style.transform = 'translateY(20px)';
    setTimeout(() => {
        newPost.style.transition = 'all 0.3s ease';
        newPost.style.opacity = '1';
        newPost.style.transform = 'translateY(0)';
    }, 10);
}

// Like functionality
function toggleLike(button) {
    const likeCount = button.querySelector('span');
    const icon = button.querySelector('i');
    
    if (button.classList.contains('liked')) {
        button.classList.remove('liked');
        icon.className = 'fas fa-heart';
        likeCount.textContent = parseInt(likeCount.textContent) - 1;
    } else {
        button.classList.add('liked');
        icon.className = 'fas fa-heart';
        likeCount.textContent = parseInt(likeCount.textContent) + 1;
    }
}

// Comment functionality
function toggleComments(button) {
    const postCard = button.closest('.post-card');
    const commentsSection = postCard.querySelector('.comments-section');
    
    if (commentsSection.style.display === 'none') {
        commentsSection.style.display = 'block';
        commentsSection.style.animation = 'fadeInUp 0.3s ease';
    } else {
        commentsSection.style.display = 'none';
    }
}

// Add comment function
function addComment(button) {
    const postCard = button.closest('.post-card');
    const commentInput = postCard.querySelector('.comment-input');
    const commentsSection = postCard.querySelector('.comments-section');
    const commentCount = postCard.querySelector('.comment-btn span');
    
    if (!commentInput.value.trim()) {
        showNotification('Please write a comment', 'error');
        return;
    }
    
    const newComment = document.createElement('div');
    newComment.className = 'comment';
    newComment.innerHTML = `
        <div class="comment-author">
            <i class="fas fa-user"></i>
            <span>You</span>
        </div>
        <p>${commentInput.value}</p>
    `;
    
    // Insert comment before the comment form
    const commentForm = commentsSection.querySelector('.comment-form');
    commentsSection.insertBefore(newComment, commentForm);
    
    // Update comment count
    commentCount.textContent = parseInt(commentCount.textContent) + 1;
    
    // Clear input
    commentInput.value = '';
    
    // Add animation
    newComment.style.opacity = '0';
    newComment.style.transform = 'translateY(10px)';
    setTimeout(() => {
        newComment.style.transition = 'all 0.3s ease';
        newComment.style.opacity = '1';
        newComment.style.transform = 'translateY(0)';
    }, 10);
}

// Payment Modal Functions
function showPaymentModal() {
    const modal = document.getElementById('payment-modal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add animation
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.transition = 'opacity 0.3s ease';
        modal.style.opacity = '1';
    }, 10);
}

function closePaymentModal() {
    const modal = document.getElementById('payment-modal');
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('payment-modal');
    if (e.target === modal) {
        closePaymentModal();
    }
});

// Payment method selection
function selectPayment(method) {
    const options = document.querySelectorAll('.payment-option');
    options.forEach(option => option.classList.remove('active'));
    
    const selectedOption = event.currentTarget;
    selectedOption.classList.add('active');
    
    // Update payment form based on method
    const paymentForm = document.querySelector('.payment-form');
    if (method === 'paypal') {
        paymentForm.innerHTML = `
            <div class="paypal-info">
                <p>You will be redirected to PayPal to complete your payment.</p>
                <div class="paypal-button">
                    <i class="fab fa-paypal"></i>
                    <span>Pay with PayPal</span>
                </div>
            </div>
        `;
    } else {
        paymentForm.innerHTML = `
            <div class="form-group">
                <label>Card Number</label>
                <input type="text" placeholder="1234 5678 9012 3456" class="card-input">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Expiry Date</label>
                    <input type="text" placeholder="MM/YY" class="card-input">
                </div>
                <div class="form-group">
                    <label>CVV</label>
                    <input type="text" placeholder="123" class="card-input">
                </div>
            </div>
            <div class="form-group">
                <label>Name on Card</label>
                <input type="text" placeholder="John Doe" class="card-input">
            </div>
        `;
    }
}

// Process payment (mock implementation)
function processPayment() {
    const paymentBtn = document.querySelector('.payment-btn');
    const originalText = paymentBtn.innerHTML;
    
    // Show loading state
    paymentBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    paymentBtn.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // Simulate successful payment
        showNotification('Payment successful! Welcome to Deep Consciousness.', 'success');
        closePaymentModal();
        
        // Update the Deep Consciousness section to show unlocked content
        unlockDeepConsciousness();
        
        // Reset button
        paymentBtn.innerHTML = originalText;
        paymentBtn.disabled = false;
    }, 3000);
}

// Unlock Deep Consciousness content
function unlockDeepConsciousness() {
    const accessCard = document.querySelector('.access-card');
    const previewItems = document.querySelectorAll('.preview-item');
    
    // Update access card
    accessCard.innerHTML = `
        <div class="access-icon">
            <i class="fas fa-unlock"></i>
        </div>
        <h3>Welcome to Deep Consciousness</h3>
        <p>You now have access to exclusive content and advanced spiritual teachings.</p>
        
        <div class="unlocked-features">
            <div class="feature">
                <i class="fas fa-check"></i>
                <span>Advanced Meditation Sessions</span>
            </div>
            <div class="feature">
                <i class="fas fa-check"></i>
                <span>Private Community Access</span>
            </div>
            <div class="feature">
                <i class="fas fa-check"></i>
                <span>Exclusive Spiritual Writings</span>
            </div>
            <div class="feature">
                <i class="fas fa-check"></i>
                <span>1-on-1 Guidance Sessions</span>
            </div>
        </div>
        
        <button class="btn btn-primary" onclick="accessExclusiveContent()">
            <i class="fas fa-play"></i>
            Access Content
        </button>
    `;
    
    // Unlock preview items
    previewItems.forEach(item => {
        item.classList.remove('locked');
        item.innerHTML = `
            <div class="unlocked-content">
                <i class="fas fa-play"></i>
                <span>Click to Access</span>
            </div>
        `;
    });
    
    showNotification('Deep Consciousness unlocked! Explore your exclusive content.', 'success');
}

// Access exclusive content
function accessExclusiveContent() {
    showNotification('Redirecting to exclusive content...', 'info');
    // Here you would typically redirect to the actual exclusive content
    setTimeout(() => {
        showNotification('Exclusive content loaded! Enjoy your spiritual journey.', 'success');
    }, 2000);
}

// File upload preview
const fileInput = document.getElementById('post-image');
if (fileInput) {
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const fileUpload = this.closest('.file-upload');
            const span = fileUpload.querySelector('span');
            span.textContent = file.name;
            fileUpload.style.borderColor = '#a855f7';
            fileUpload.style.background = 'rgba(168, 85, 247, 0.1)';
        }
    });
}

// Video play functionality
document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const videoCard = this.closest('.video-card');
        const title = videoCard.querySelector('h3').textContent;
        showNotification(`Playing: ${title}`, 'info');
    });
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button onclick="this.parentElement.remove()" class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Utility function to get time ago
function getTimeAgo(date) {
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.video-card, .post-card, .access-card, .stat');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
    
    // Initialize existing like buttons
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            toggleLike(this);
        });
    });
    
    // Initialize existing comment buttons
    document.querySelectorAll('.comment-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            toggleComments(this);
        });
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        font-size: 1rem;
    }
    
    .comment-form {
        margin-top: 1rem;
        display: grid;
        gap: 1rem;
    }
    
    .comment-input {
        padding: 0.75rem;
        border: 2px solid rgba(168, 85, 247, 0.3);
        border-radius: 10px;
        font-family: inherit;
        resize: vertical;
        min-height: 80px;
        background: rgba(15, 15, 35, 0.8);
        color: #ffffff;
    }
    
    .comment-input:focus {
        outline: none;
        border-color: #a855f7;
        box-shadow: 0 0 20px rgba(168, 85, 247, 0.2);
    }
    
    .embedded-video {
        background: rgba(26, 26, 46, 0.8);
        border-radius: 15px;
        overflow: hidden;
        border: 1px solid rgba(168, 85, 247, 0.2);
        backdrop-filter: blur(10px);
    }
    
    .video-wrapper {
        position: relative;
        width: 100%;
        background: #000;
    }
    
    .video-info {
        padding: 1.5rem;
        color: #ffffff;
    }
    
    .video-info h4 {
        margin-bottom: 0.5rem;
        color: #a855f7;
    }
    
    .video-info p {
        color: #cbd5e1;
        margin-bottom: 1rem;
    }
    
    .paypal-info {
        text-align: center;
        padding: 2rem;
    }
    
    .paypal-info p {
        color: #cbd5e1;
        margin-bottom: 2rem;
    }
    
    .paypal-button {
        display: inline-flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem 2rem;
        background: #0070ba;
        color: white;
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .paypal-button:hover {
        background: #005ea6;
        transform: translateY(-2px);
    }
    
    .unlocked-features {
        display: grid;
        gap: 1rem;
        margin-bottom: 2rem;
    }
    
    .unlocked-content {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(168, 85, 247, 0.2);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #a855f7;
        font-size: 1.2rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .unlocked-content:hover {
        background: rgba(168, 85, 247, 0.3);
        transform: scale(1.05);
    }
    
    .unlocked-content i {
        font-size: 3rem;
        margin-bottom: 1rem;
        color: #a855f7;
    }
`;
document.head.appendChild(style); 