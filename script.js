// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random size between 4px and 12px
        const size = Math.random() * 8 + 4;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random position
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Random animation duration
        particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        particlesContainer.appendChild(particle);
    }
}

// Create falling hearts
function createFallingHearts() {
    const heartsContainer = document.getElementById('hearts');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('falling-heart');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        // Random position
        heart.style.left = `${Math.random() * 100}%`;
        
        // Random animation duration between 3-6 seconds
        heart.style.animationDuration = `${Math.random() * 3 + 3}s`;
        
        // Random size
        const size = Math.random() * 15 + 15;
        heart.style.fontSize = `${size}px`;
        
        heartsContainer.appendChild(heart);
        
        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 800); // Create a new heart every 800ms
}

// Create confetti
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#FFB6C1', '#FF69B4', '#FFD700', '#FFA500', '#FF1493', '#DDA0DD', '#87CEEB'];
    
    setInterval(() => {
        const confetto = document.createElement('div');
        confetto.classList.add('confetto');
        
        // Random color
        confetto.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Random position
        confetto.style.left = `${Math.random() * 100}%`;
        
        // Random animation duration
        confetto.style.animationDuration = `${Math.random() * 2 + 2}s`;
        
        // Random rotation
        confetto.style.setProperty('--rotation', `${Math.random() * 360}deg`);
        
        confettiContainer.appendChild(confetto);
        
        // Remove after animation
        setTimeout(() => {
            confetto.remove();
        }, 4000);
    }, 200); // Create confetti more frequently
}


// Intersection Observer for scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements with data-animate attribute
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach(el => observer.observe(el));

    // Observe photo cards
    const photoCards = document.querySelectorAll('.photo-card');
    photoCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(card);
    });

    // Observe about and wishes sections
    const aboutContent = document.querySelector('.about-content');
    const wishesContent = document.querySelector('.wishes-content');
    
    if (aboutContent) observer.observe(aboutContent);
    if (wishesContent) observer.observe(wishesContent);
}

// Add sparkle effect on mouse move (subtle)
function addInteractiveSparkles() {
    let lastSparkleTime = 0;
    const sparkleDelay = 300; // milliseconds

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastSparkleTime < sparkleDelay) return;
        
        lastSparkleTime = now;

        const sparkle = document.createElement('div');
        sparkle.className = 'interactive-sparkle';
        sparkle.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 6px;
            height: 6px;
            background: radial-gradient(circle, rgba(255, 215, 0, 0.8), transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: sparkle-fade 1s ease-out forwards;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    });

    // Add CSS animation for interactive sparkles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkle-fade {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: scale(3) rotate(180deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Add smooth parallax effect to hero
function setupParallax() {
    const hero = document.querySelector('.hero');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5;
        
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Add hover effect to gallery cards
function enhanceGalleryCards() {
    const photoCards = document.querySelectorAll('.photo-card');
    
    photoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize confetti effect (subtle)
function createConfetti() {
    const confettiColors = ['#FFB6C1', '#FFDAB9', '#E6E6FA', '#FFD700'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            const size = Math.random() * 6 + 3;
            const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            const left = Math.random() * 100;
            const borderRadius = Math.random() > 0.5 ? '50%' : '0';
            const duration = Math.random() * 3 + 2;
            
            confetti.style.cssText = `
                position: fixed;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                top: -10px;
                left: ${left}%;
                border-radius: ${borderRadius};
                opacity: 0.7;
                z-index: 9999;
                pointer-events: none;
                animation: fall ${duration}s linear forwards;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }, i * 50);
    }
    
    // Add fall animation
    if (!document.querySelector('#confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Add text reveal animation for wishes
function animateWishesText() {
    const wishesText = document.querySelector('.wishes-text');
    if (!wishesText) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const paragraphs = wishesText.querySelectorAll('p');
                paragraphs.forEach((p, index) => {
                    p.style.opacity = '0';
                    p.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        p.style.transition = 'all 0.8s ease';
                        p.style.opacity = '1';
                        p.style.transform = 'translateY(0)';
                    }, index * 300);
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    observer.observe(wishesText);
}

// Add pulse effect to section titles
function animateSectionTitles() {
    const titles = document.querySelectorAll('.section-title');
    
    titles.forEach(title => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'pulse 2s ease-in-out';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(title);
    });
}

// Initialize all features
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    setupScrollAnimations();
    addInteractiveSparkles();
    setupParallax();
    enhanceGalleryCards();
    animateWishesText();
    animateSectionTitles();
    
    // Create confetti on page load
    setTimeout(createConfetti, 500);
    
    // Add periodic confetti
    setInterval(() => {
        if (Math.random() > 0.7) {
            createConfetti();
        }
    }, 30000); // Every 30 seconds with 30% chance
});

// Add smooth scroll for any internal links (if added later)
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

// Performance optimization: Reduce animations on low-end devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.body.classList.add('reduce-motion');
    
    const style = document.createElement('style');
    style.textContent = `
        .reduce-motion * {
            animation-duration: 0.5s !important;
        }
    `;
    document.head.appendChild(style);
}

// Initialize falling hearts
createFallingHearts();

// Initialize confetti
createConfetti();

// Birthday Cake Click - Blow out candles and show wish card
const cake = document.getElementById('cake');
const cakeContainer = document.getElementById('cakeContainer');
const wishCardOverlay = document.getElementById('wishCardOverlay');
const closeWishCard = document.getElementById('closeWishCard');

let candlesBlown = false;

cake.addEventListener('click', () => {
    if (!candlesBlown) {
        candlesBlown = true;
        
        // Add blow effect to candles
        const flames = document.querySelectorAll('.flame');
        flames.forEach((flame, index) => {
            setTimeout(() => {
                flame.style.animation = 'blow-out 0.5s ease-out forwards';
            }, index * 100);
        });
        
        // Hide hint
        const hint = document.querySelector('.cake-hint');
        if (hint) {
            hint.style.opacity = '0';
        }
        
        // Create extra confetti burst
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const confettiContainer = document.getElementById('confetti');
                const colors = ['#FFB6C1', '#FF69B4', '#FFD700', '#FFA500', '#FF1493', '#DDA0DD', '#87CEEB'];
                
                const confetto = document.createElement('div');
                confetto.classList.add('confetto');
                confetto.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetto.style.left = `${45 + Math.random() * 10}%`;
                confetto.style.animationDuration = `${Math.random() * 2 + 2}s`;
                confetto.style.setProperty('--rotation', `${Math.random() * 360}deg`);
                
                confettiContainer.appendChild(confetto);
                
                setTimeout(() => confetto.remove(), 4000);
            }, i * 50);
        }
        
        // Show wish card after delay
        setTimeout(() => {
            wishCardOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }, 1500);
    }
});

// Close wish card
closeWishCard.addEventListener('click', () => {
    wishCardOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close on overlay click
wishCardOverlay.addEventListener('click', (e) => {
    if (e.target === wishCardOverlay) {
        wishCardOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});
