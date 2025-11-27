// script.js

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initHeroSection();
    initSmoothScrolling();
    initCharacterCards();
    initMapCards();
    initModeCards();
    initCTAButtons();
});

// Navigation Dropdown Functionality
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const link = item.querySelector('a');
        const dropdown = item.querySelector('.dropdown');
        
        // Click event for navigation items
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close all other dropdowns
            navItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current dropdown
            item.classList.toggle('active');
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-item')) {
            navItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    });
}

// Hero Section Video Controls
function initHeroSection() {
    const heroVideo = document.querySelector('.hero .bg-video');
    const playBtn = document.querySelector('.play-btn');
    
    if (playBtn && heroVideo) {
        playBtn.addEventListener('click', function() {
            // Scroll to download section or trigger download
            const downloadSection = document.querySelector('.cta');
            if (downloadSection) {
                downloadSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Ensure video plays correctly
    if (heroVideo) {
        heroVideo.addEventListener('loadeddata', function() {
            console.log('Hero video loaded successfully');
        });
        
        heroVideo.addEventListener('error', function() {
            console.error('Error loading hero video');
        });
    }
}

// Smooth Scrolling for Internal Links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only process internal links that aren't dropdown toggles
            if (href !== '#' && !this.closest('.nav-item')) {
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Character Cards Interaction
function initCharacterCards() {
    const characterCards = document.querySelectorAll('.character-display, .character-display1, .character-display2, .character-display3');
    
    characterCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        // Click to expand character bio
        card.addEventListener('click', function() {
            const details = this.querySelector('.character-details, .character-details1, .character-details2, .character-details3');
            if (details) {
                details.classList.toggle('expanded');
            }
        });
    });
}

// Map Cards Interaction
function initMapCards() {
    const mapCards = document.querySelectorAll('.map-card');
    
    mapCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        // Click to show more map info
        card.addEventListener('click', function() {
            const mapInfo = this.querySelector('.map-info, .map-info1, .map-info2');
            if (mapInfo) {
                mapInfo.classList.toggle('expanded');
            }
        });
    });
}

// Mode Cards Interaction
function initModeCards() {
    const modeCards = document.querySelectorAll('.mode');
    
    modeCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.filter = 'brightness(1.1)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.filter = 'brightness(1)';
        });
        
        // Click to select mode
        card.addEventListener('click', function() {
            // Remove active class from all modes
            modeCards.forEach(otherCard => {
                otherCard.classList.remove('active');
            });
            
            // Add active class to clicked mode
            this.classList.add('active');
            
            // You could add functionality to show mode details here
            const modeLabel = this.querySelector('.mode-label').textContent;
            console.log(`Selected mode: ${modeLabel}`);
        });
    });
}

// CTA Button Functionality
function initCTAButtons() {
    const ctaButtons = document.querySelectorAll('.Download-beta, .cta button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add loading state
            const originalText = this.textContent;
            this.textContent = 'Downloading...';
            this.style.opacity = '0.7';
            
            // Simulate download process
            setTimeout(() => {
                this.textContent = 'Download Complete!';
                this.style.backgroundColor = '#4CAF50';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.opacity = '1';
                    this.style.backgroundColor = '';
                }, 2000);
            }, 1500);
            
            // In a real scenario, you would trigger actual download here
            console.log('Download initiated');
        });
    });
}

// Scroll Animation for Sections
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe sections for fade-in animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-out');
        observer.observe(section);
    });
}

// Responsive Navigation for Mobile
function initMobileNavigation() {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    const logo = document.querySelector('.logo');
    
    // Create mobile menu button
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    
    // Insert mobile menu button
    header.insertBefore(mobileMenuBtn, nav);
    
    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function() {
        nav.classList.toggle('mobile-active');
        this.innerHTML = nav.classList.contains('mobile-active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
}

// Video Background Fallback
function initVideoFallbacks() {
    const videos = document.querySelectorAll('.bg-video');
    
    videos.forEach(video => {
        video.addEventListener('error', function() {
            console.warn('Video failed to load, applying fallback background');
            const parent = this.closest('.hero, .highlight');
            if (parent) {
                parent.style.backgroundImage = 'url("fallback-image.jpg")';
                parent.style.backgroundSize = 'cover';
                parent.style.backgroundPosition = 'center';
            }
        });
    });
}

// Initialize all functions when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initHeroSection();
    initSmoothScrolling();
    initCharacterCards();
    initMapCards();
    initModeCards();
    initCTAButtons();
    initScrollAnimations();
    initMobileNavigation();
    initVideoFallbacks();
});

// Window resize handler
window.addEventListener('resize', function() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
        const nav = document.querySelector('nav');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        
        if (nav && mobileMenuBtn) {
            nav.classList.remove('mobile-active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    }
});

// Add some CSS classes dynamically for animations
const style = document.createElement('style');
style.textContent = `
    .fade-out {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    .fade-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .mobile-menu-btn {
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 10px;
    }
    
    @media (max-width: 768px) {
        .mobile-menu-btn {
            display: block;
        }
        
        nav ul {
            display: none;
        }
        
        nav.mobile-active ul {
            display: block;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(0, 0, 0, 0.9);
            z-index: 1000;
        }
    }
`;
document.head.appendChild(style);