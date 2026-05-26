// ============================================
// OPENING POPUP
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const popupOverlay = document.getElementById('popupOverlay');
    const popupBtn = document.getElementById('popupBtn');
    
    // Check if popup was already shown in this session
    if (!sessionStorage.getItem('popupShown')) {
        popupOverlay.classList.remove('hidden');
        sessionStorage.setItem('popupShown', 'true');
    } else {
        popupOverlay.classList.add('hidden');
    }
    
    popupBtn.addEventListener('click', function() {
        popupOverlay.classList.add('hidden');
    });
    
    // Close popup when clicking outside
    popupOverlay.addEventListener('click', function(e) {
        if (e.target === popupOverlay) {
            popupOverlay.classList.add('hidden');
        }
    });
});

// ============================================
// COUNTDOWN TIMER
// ============================================
function updateCountdown() {
    // Target date: June 4, 2026, 5:00 PM
    const targetDate = new Date('2026-06-04T17:00:00').getTime();
    
    function calculateTime() {
        const now = new Date().getTime();
        const difference = targetDate - now;
        
        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);
            
            document.getElementById('days').textContent = String(days).padStart(2, '0');
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        } else {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
        }
    }
    
    calculateTime();
    setInterval(calculateTime, 1000);
}

updateCountdown();

// ============================================
// BACKGROUND MUSIC TOGGLE
// ============================================
const musicBtn = document.getElementById('musicBtn');
const birthdayMusic = document.getElementById('birthdayMusic');
let isPlaying = false;

musicBtn.addEventListener('click', function() {
    if (isPlaying) {
        birthdayMusic.pause();
        musicBtn.classList.remove('playing');
        isPlaying = false;
    } else {
        birthdayMusic.play().catch(error => {
            console.log('Audio playback failed:', error);
            alert('Please allow audio playback');
        });
        musicBtn.classList.add('playing');
        isPlaying = true;
    }
});

// ============================================
// BLESSINGS/MESSAGES
// ============================================
const addMessageCard = document.getElementById('addMessageCard');
const messageFormWrapper = document.getElementById('messageFormWrapper');
const messageForm = document.getElementById('messageForm');
const cancelBtn = document.getElementById('cancelBtn');

addMessageCard.addEventListener('click', function() {
    messageFormWrapper.classList.add('active');
});

cancelBtn.addEventListener('click', function() {
    messageFormWrapper.classList.remove('active');
});

messageFormWrapper.addEventListener('click', function(e) {
    if (e.target === messageFormWrapper) {
        messageFormWrapper.classList.remove('active');
    }
});

messageForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const visitorName = document.getElementById('visitorName').value;
    const visitorMessage = document.getElementById('visitorMessage').value;
    
    // Create new blessing card
    const newCard = document.createElement('div');
    newCard.className = 'blessing-card';
    newCard.innerHTML = `
        <p class="blessing-text">"${visitorMessage}"</p>
        <p class="blessing-author">- ${visitorName}</p>
    `;
    
    // Insert before the "Add Message" card
    const blessingsContainer = document.querySelector('.blessings-container');
    blessingsContainer.insertBefore(newCard, addMessageCard);
    
    // Save to localStorage
    let messages = JSON.parse(localStorage.getItem('birthdayMessages') || '[]');
    messages.push({
        name: visitorName,
        message: visitorMessage,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('birthdayMessages', JSON.stringify(messages));
    
    // Reset form and close
    messageForm.reset();
    messageFormWrapper.classList.remove('active');
    
    // Show success feedback
    showNotification('Message added successfully!');
});

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Load saved messages on page load
function loadSavedMessages() {
    const messages = JSON.parse(localStorage.getItem('birthdayMessages') || '[]');
    const blessingsContainer = document.querySelector('.blessings-container');
    
    messages.forEach(msg => {
        const newCard = document.createElement('div');
        newCard.className = 'blessing-card';
        newCard.innerHTML = `
            <p class="blessing-text">"${msg.message}"</p>
            <p class="blessing-author">- ${msg.name}</p>
        `;
        blessingsContainer.insertBefore(newCard, addMessageCard);
    });
}

loadSavedMessages();

// ============================================
// CONFETTI ANIMATION
// ============================================
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Confetti {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 5 + 3;
        this.speedX = Math.random() * 4 - 2;
        this.speedY = Math.random() * 3 + 2;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = Math.random() * 0.1 - 0.05;
        
        const colors = ['#D4AF37', '#F0E68C', '#2D5016', '#4A7C2C', '#FFFFFF'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
        this.speedY += 0.1; // gravity
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
    
    isOffScreen() {
        return this.y > canvas.height;
    }
}

let confetti = [];

// Create initial confetti burst
function createConfettiBurst() {
    for (let i = 0; i < 50; i++) {
        confetti.push(new Confetti());
    }
}

// Animate confetti
function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    confetti = confetti.filter(c => !c.isOffScreen());
    
    confetti.forEach(c => {
        c.update();
        c.draw();
    });
    
    if (confetti.length > 0) {
        requestAnimationFrame(animateConfetti);
    }
}

// Trigger confetti on popup close or page load
document.addEventListener('DOMContentLoaded', () => {
    createConfettiBurst();
    animateConfetti();
    
    // Add more confetti on button clicks
    document.querySelectorAll('.popup-btn, .rsvp-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            createConfettiBurst();
            animateConfetti();
        });
    });
});

// ============================================
// SMOOTH SCROLL ENHANCEMENT
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// PARALLAX EFFECT (Optional Enhancement)
// ============================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-image-wrapper');
    if (hero) {
        const scrollPosition = window.scrollY;
        hero.style.transform = `translateY(${scrollPosition * 0.3}px)`;
    }
});

// ============================================
// MOBILE OPTIMIZATION
// ============================================
// Prevent zoom on double tap
let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// ============================================
// SHARE FUNCTIONALITY ENHANCEMENT
// ============================================
function shareOnWhatsApp() {
    const text = "You're invited to Ashrika's 8th Birthday Party on June 4, 2026! 🎂✨";
    const url = `https://wa.me/?text=${encodeURIComponent(text)} Check out: ${window.location.href}`;
    window.open(url, '_blank');
}

function shareOnFacebook() {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank');
}

// Add share buttons to footer (optional)
document.addEventListener('DOMContentLoaded', () => {
    const shareButtons = document.createElement('div');
    shareButtons.style.cssText = `
        display: flex;
        gap: 10px;
        justify-content: center;
        margin-top: 15px;
    `;
    
    const whatsappBtn = document.createElement('a');
    whatsappBtn.href = '#';
    whatsappBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
    whatsappBtn.style.cssText = `
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        background: #25D366;
        color: white;
        border-radius: 50%;
        text-decoration: none;
        transition: all 0.3s ease;
        font-size: 20px;
    `;
    whatsappBtn.addEventListener('click', (e) => {
        e.preventDefault();
        shareOnWhatsApp();
    });
    
    const facebookBtn = document.createElement('a');
    facebookBtn.href = '#';
    facebookBtn.innerHTML = '<i class="fab fa-facebook"></i>';
    facebookBtn.style.cssText = `
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        background: #1877F2;
        color: white;
        border-radius: 50%;
        text-decoration: none;
        transition: all 0.3s ease;
        font-size: 20px;
    `;
    facebookBtn.addEventListener('click', (e) => {
        e.preventDefault();
        shareOnFacebook();
    });
    
    shareButtons.appendChild(whatsappBtn);
    shareButtons.appendChild(facebookBtn);
    
    const footer = document.querySelector('.footer');
    footer.appendChild(shareButtons);
});

// ============================================
// PAGE VISIBILITY - AUTO-PLAY MUSIC ON FOCUS
// ============================================
document.addEventListener('visibilitychange', () => {
    if (document.hidden && isPlaying) {
        birthdayMusic.pause();
    }
});

// ============================================
// EASTER EGG - DOUBLE TAP FOR CONFETTI
// ============================================
let lastDoubleTap = 0;
document.addEventListener('dblclick', () => {
    const now = Date.now();
    if (now - lastDoubleTap < 500) {
        createConfettiBurst();
        animateConfetti();
    }
    lastDoubleTap = now;
});

console.log('Ashrika Birthday Invitation - All systems ready! 🎉');
