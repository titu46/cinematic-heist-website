// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Loading Screen
window.addEventListener('load', () => {
  const loadingScreen = document.getElementById('loadingScreen');
  gsap.to(loadingScreen, {
    opacity: 0,
    pointerEvents: 'none',
    duration: 1,
    delay: 2
  });
});

// Music Toggle
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
let isMusicPlaying = false;

musicToggle.addEventListener('click', () => {
  if (isMusicPlaying) {
    bgMusic.pause();
    musicToggle.textContent = '🔊 MUSIC';
    isMusicPlaying = false;
  } else {
    bgMusic.play().catch(err => console.log('Music autoplay blocked:', err));
    musicToggle.textContent = '🔇 MUSIC';
    isMusicPlaying = true;
  }
});

// Parallax Effect
window.addEventListener('mousemove', (e) => {
  const parallaxBg = document.querySelector('.parallax-bg');
  if (parallaxBg) {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    gsap.to(parallaxBg, {
      x: x * 20 - 10,
      y: y * 20 - 10,
      duration: 0.5,
      overwrite: 'auto'
    });
  }
});

// Scroll Animations
gsap.utils.toArray('.character-card').forEach((card) => {
  gsap.fromTo(card, 
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: card,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );
});

gsap.utils.toArray('.timeline-item').forEach((item) => {
  gsap.fromTo(item,
    { opacity: 0, x: -50 },
    {
      opacity: 1,
      x: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: item,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );
});

gsap.utils.toArray('.gallery-item').forEach((item) => {
  gsap.fromTo(item,
    { opacity: 0, scale: 0.8 },
    {
      opacity: 1,
      scale: 1,
      duration: 0.8,
      scrollTrigger: {
        trigger: item,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );
});

// Glow Effect on Scroll
window.addEventListener('scroll', () => {
  const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
  const glowIntensity = Math.sin(scrollProgress * Math.PI) * 30;
  document.documentElement.style.setProperty('--glow', glowIntensity);
});

// Navbar Scroll Effect
let lastScrollTop = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  
  if (scrollTop > lastScrollTop && scrollTop > 100) {
    // Scrolling down
    navbar.style.transform = 'translateY(-100%)';
  } else {
    // Scrolling up
    navbar.style.transform = 'translateY(0)';
  }
  
  lastScrollTop = scrollTop;
}, false);

gsap.to(navbar, {
  transition: 'transform 0.3s ease'
});

// Contact Form
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show success animation
    const button = contactForm.querySelector('button[type="submit"]');
    const originalText = button.textContent;
    
    gsap.to(button, {
      opacity: 0.5,
      duration: 0.3
    });
    
    button.textContent = '✓ APPLICATION RECEIVED';
    button.disabled = true;
    
    setTimeout(() => {
      contactForm.reset();
      button.textContent = originalText;
      button.disabled = false;
      
      gsap.to(button, {
        opacity: 1,
        duration: 0.3
      });
    }, 2000);
  });
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      gsap.to(window, {
        scrollTo: { y: target.offsetTop - 60 },
        duration: 1,
        ease: 'power2.inOut'
      });
    }
  });
});

// Text reveal animation on hero
const heroTitle = document.querySelector('.hero-title h1');
if (heroTitle) {
  const letters = heroTitle.innerText.split('');
  heroTitle.innerHTML = letters.map((letter, i) => 
    `<span style="display:inline-block; opacity:0;">${letter}</span>`
  ).join('');
  
  gsap.to(heroTitle.querySelectorAll('span'), {
    opacity: 1,
    y: 0,
    stagger: 0.05,
    duration: 0.5,
    delay: 0.5
  });
}

// Auto-load music on scroll (optional)
let musicAutoPlay = false;
window.addEventListener('scroll', () => {
  if (window.scrollY > 500 && !musicAutoPlay && !isMusicPlaying) {
    musicAutoPlay = true;
    // Uncomment below to auto-play music after scrolling
    // bgMusic.play().catch(err => console.log('Music autoplay blocked:', err));
  }
});

console.log('🎬 HEIST Website Loaded - Ready for Operation');