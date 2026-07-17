// 1. Sticky Navbar Background Blur Change on Scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 2. Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu() {
    mobileMenu.classList.toggle('open');
}

menuToggle.addEventListener('click', toggleMenu);
closeMenu.addEventListener('click', toggleMenu);

// Close menu when any mobile link is clicked
mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
});

// 3. Menu Tabs Functionality
const tabBtns = document.querySelectorAll('.tab-btn');
const menuContents = document.querySelectorAll('.menu-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active classes
        tabBtns.forEach(b => b.classList.remove('active'));
        menuContents.forEach(c => c.classList.remove('active'));

        // Add active class
        btn.classList.add('active');

        // Show content
        const targetId = btn.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});

// 4. Smooth Scroll Reveal Animations
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

reveal();
window.addEventListener('scroll', reveal);

// 5. Gen Z Reels Auto-Play Logic (Performance Optimized)
const videos = document.querySelectorAll('.reel-video');

const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Play gracefully when on screen
            entry.target.play().catch(e => console.log("Autoplay prevented by browser."));
        } else {
            entry.target.pause();
        }
    });
}, { threshold: 0.5 }); // Triggers when 50% of the video is visible

videos.forEach(video => {
    videoObserver.observe(video);
});