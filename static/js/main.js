// ===== Hero Animations =====
const logo = document.querySelector('.fly-in');
const texts = document.querySelectorAll('.fade-text');
const arrow = document.getElementById('scrollArrow');
const video = document.getElementById('introVideo');

window.addEventListener("load", () => {
    if (logo) {
        setTimeout(() => {
            logo.classList.add('show');
            setTimeout(() => {
                texts.forEach((el, i) => {
                    setTimeout(() => el.classList.add('show'), i * 300);
                });
                setTimeout(() => arrow.classList.add('show'), 800);
            }, 800);
        }, 300);
    }
});

// ===== Scroll Animations for About & Services =====
const slideElems = document.querySelectorAll('.slide-left, .slide-right');
const fadeElems = document.querySelectorAll('.fade-up');

const appearObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add('show');
        else entry.target.classList.remove('show'); // fade/slide out
    });
}, { threshold: 0.2, rootMargin: "0px 0px -50px 0px" });

slideElems.forEach(el => appearObserver.observe(el));
fadeElems.forEach(el => appearObserver.observe(el));

const text = "Hi, I am Naga Vamsi.";
const typingSpeed = 150; // typing speed
const erasingSpeed = 100; // erasing speed
const delayBetween = 2000; // pause before erasing
let i = 0;
let typing = true;

function typeLoop() {
    const element = document.getElementById("typingText");
    if (typing) {
        element.textContent += text.charAt(i);
        i++;
        if (i < text.length) {
            setTimeout(typeLoop, typingSpeed);
        } else {
            typing = false;
            setTimeout(typeLoop, delayBetween);
        }
    } else {
        element.textContent = element.textContent.slice(0, -1);
        if (element.textContent.length > 0) {
            setTimeout(typeLoop, erasingSpeed);
        } else {
            typing = true;
            i = 0;
            setTimeout(typeLoop, typingSpeed);
        }
    }
}

// Trigger typing effect when About Me section comes into view
const aboutSection = document.getElementById('about');
const typingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            typeLoop();
            typingObserver.unobserve(aboutSection);
        }
    });
}, { threshold: 0.3 });

typingObserver.observe(aboutSection);

// ===== Modal for Works Section =====
function openModal(videoUrl, title) {
    const modal = document.getElementById('videoModal');
    document.getElementById('modalVideo').src = videoUrl;
    document.getElementById('modalTitle').innerText = title;
    modal.classList.remove('hidden');
}

function closeModal() {
    const modal = document.getElementById('videoModal');
    modal.classList.add('hidden');
    document.getElementById('modalVideo').src = '';
}

// ===== Navbar Mobile Toggle =====
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const navbar = document.getElementById('navbar');

if(mobileMenuButton){
    mobileMenuButton.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
}

// ===== Navbar Hide on Scroll =====
let lastScrollTop = 0;
window.addEventListener("scroll", function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if(scrollTop > lastScrollTop) navbar.style.transform = "translateY(-100%)";
    else navbar.style.transform = "translateY(0)";
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);