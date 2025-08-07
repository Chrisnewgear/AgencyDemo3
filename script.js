// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Header background on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.background = "rgba(28, 28, 28, 0.98)";
  } else {
    header.style.background = "rgba(28, 28, 28, 0.95)";
  }
});

// Counter animation
const animateCounter = (element, target) => {
  let current = 0;
  const increment = target / 100;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent =
      Math.floor(current) +
      (element.textContent.includes("+") ? "+" : "") +
      (element.textContent.includes("%") ? "%" : "");
  }, 20);
};

// Intersection Observer for animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";

      // Animate counters
      if (entry.target.classList.contains("stat-item")) {
        const h3 = entry.target.querySelector("h3");
        const text = h3.textContent;
        const number = parseInt(text.replace(/\D/g, ""));
        h3.textContent =
          "0" +
          (text.includes("+") ? "+" : "") +
          (text.includes("%") ? "%" : "");
        animateCounter(h3, number);
      }
    }
  });
});

// Observe elements for animation
document.querySelectorAll(".service-card, .stat-item, .highlight-item, .portfolio-item, .testimonial-card").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "all 0.6s ease";
  observer.observe(el);
});

// Form submission
document
  .querySelector(".contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("¡Gracias por tu interés! Nos pondremos en contacto contigo pronto.");
  });

// Parallax effect
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const rate = scrolled * -0.5;
  
  // Parallax for floating elements
  document.querySelectorAll('.floating-element').forEach((element, index) => {
    const speed = (index + 1) * 0.3;
    element.style.transform = `translateY(${rate * speed}px)`;
  });

  // Parallax background for hero
  const parallaxBg = document.querySelector('.parallax-bg');
  if (parallaxBg) {
    const heroHeight = document.querySelector('.hero').offsetHeight;
    const scrollPercent = Math.min(scrolled / heroHeight, 1);
    parallaxBg.style.transform = `translate3d(0, ${scrolled * 0.5}px, 0) scale(${1 + scrollPercent * 0.1})`;
  }

  // Parallax for gallery section
  const parallaxSection = document.querySelector('.parallax-section');
  if (parallaxSection) {
    const rect = parallaxSection.getBoundingClientRect();
    const speed = 0.3;
    
    if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
      const yPos = -(scrolled - parallaxSection.offsetTop) * speed;
      parallaxSection.style.transform = `translate3d(0, ${yPos}px, 0)`;
    }
  }

  // Parallax effect for gallery items
  document.querySelectorAll('.gallery-item').forEach((item, index) => {
    const rect = item.getBoundingClientRect();
    const speed = 0.1 + (index % 3) * 0.05;
    
    if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
      const yPos = (window.innerHeight - rect.top) * speed;
      item.style.transform = `translateY(${yPos - 50}px)`;
    }
  });
});

// Enhanced scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

// 3D tilt effect for gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });
  
  item.addEventListener('mouseleave', () => {
    item.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  });
});

// Add staggered animations to grid items
const addStaggeredAnimation = (selector, delay = 100) => {
  document.querySelectorAll(selector).forEach((item, index) => {
    item.style.animationDelay = `${index * delay}ms`;
  });
};

// Apply staggered animations when page loads
window.addEventListener('load', () => {
  addStaggeredAnimation('.service-card', 200);
  addStaggeredAnimation('.portfolio-item', 150);
  addStaggeredAnimation('.testimonial-card', 100);
  addStaggeredAnimation('.highlight-item', 100);
  addStaggeredAnimation('.gallery-item', 100);
});

// Optimized scroll performance
let ticking = false;

function updateParallax() {
  const scrolled = window.pageYOffset;
  const windowHeight = window.innerHeight;
  const rate = scrolled * -0.5;
  
  // Parallax for floating elements
  document.querySelectorAll('.floating-element').forEach((element, index) => {
    const speed = (index + 1) * 0.3;
    const yPos = rate * speed;
    const rotation = scrolled * 0.05 * (index + 1);
    element.style.transform = `translateY(${yPos}px) rotate(${rotation}deg)`;
  });

  // Enhanced parallax background for hero
  const parallaxBg = document.querySelector('.parallax-bg');
  if (parallaxBg) {
    const heroHeight = document.querySelector('.hero').offsetHeight;
    const scrollPercent = Math.min(scrolled / heroHeight, 1);
    const scale = 1 + scrollPercent * 0.2;
    const yPos = scrolled * 0.6;
    parallaxBg.style.transform = `translate3d(0, ${yPos}px, 0) scale(${scale}) rotate(${scrolled * 0.02}deg)`;
  }

  // Services section parallax
  const services = document.querySelector('.services');
  if (services) {
    const rect = services.getBoundingClientRect();
    if (rect.bottom >= 0 && rect.top <= windowHeight) {
      const servicesBefore = services.querySelector('::before') || services;
      const servicesAfter = services.querySelector('::after') || services;
      
      // Use CSS custom properties for smooth animation
      const yOffset = (windowHeight - rect.top) * 0.1;
      services.style.setProperty('--parallax-y', `${yOffset}px`);
    }
  }

  // Stats section parallax
  const stats = document.querySelector('.stats');
  if (stats) {
    const rect = stats.getBoundingClientRect();
    if (rect.bottom >= 0 && rect.top <= windowHeight) {
      const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
      const yOffset = progress * 100;
      stats.style.setProperty('--parallax-offset', `${yOffset}px`);
    }
  }

  // About section parallax
  const about = document.querySelector('.about');
  if (about) {
    const rect = about.getBoundingClientRect();
    if (rect.bottom >= 0 && rect.top <= windowHeight) {
      const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
      const yOffset = progress * 50;
      const rotation = progress * 180;
      about.style.setProperty('--parallax-y', `${yOffset}px`);
      about.style.setProperty('--parallax-rotation', `${rotation}deg`);
    }
  }

  // Portfolio section parallax
  const portfolio = document.querySelector('.portfolio');
  if (portfolio) {
    const rect = portfolio.getBoundingClientRect();
    if (rect.bottom >= 0 && rect.top <= windowHeight) {
      const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
      const xOffset = progress * 30;
      const yOffset = progress * -20;
      portfolio.style.setProperty('--parallax-x', `${xOffset}px`);
      portfolio.style.setProperty('--parallax-y', `${yOffset}px`);
    }
  }

  // Testimonials parallax
  const testimonials = document.querySelector('.testimonials');
  if (testimonials) {
    const rect = testimonials.getBoundingClientRect();
    if (rect.bottom >= 0 && rect.top <= windowHeight) {
      const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
      const yOffset = progress * 40;
      const scale = 1 + progress * 0.1;
      testimonials.style.setProperty('--parallax-y', `${yOffset}px`);
      testimonials.style.setProperty('--parallax-scale', scale);
    }
  }

  // Parallax for gallery section
  const parallaxSection = document.querySelector('.parallax-section');
  if (parallaxSection) {
    const rect = parallaxSection.getBoundingClientRect();
    const speed = 0.4;
    
    if (rect.bottom >= 0 && rect.top <= windowHeight) {
      const yPos = -(scrolled - parallaxSection.offsetTop) * speed;
      parallaxSection.style.transform = `translate3d(0, ${yPos}px, 0)`;
    }
  }

  // Individual gallery items parallax
  document.querySelectorAll('.gallery-item').forEach((item, index) => {
    const rect = item.getBoundingClientRect();
    const speed = 0.05 + (index % 4) * 0.02;
    
    if (rect.bottom >= 0 && rect.top <= windowHeight) {
      const progress = (windowHeight - rect.top) / windowHeight;
      const yPos = progress * 30 * speed;
      const rotation = progress * 2 * (index % 2 === 0 ? 1 : -1);
      item.style.transform = `translateY(${yPos}px) rotate(${rotation}deg)`;
    }
  });

  // Parallax for service cards
  document.querySelectorAll('.service-card').forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    if (rect.bottom >= 0 && rect.top <= windowHeight) {
      const progress = (windowHeight - rect.top) / windowHeight;
      const yOffset = progress * 20 * (index % 2 === 0 ? 1 : -1);
      card.style.transform = `translateY(${yOffset}px)`;
    }
  });

  ticking = false;
}

function requestTick() {
  if (!ticking) {
    requestAnimationFrame(updateParallax);
    ticking = true;
  }
}

// Use optimized scroll listener
window.addEventListener('scroll', requestTick);

// Reveal animation for scroll elements
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.1 });

// Apply reveal animations to new elements
document.querySelectorAll('.gallery-item, .image-placeholder').forEach(el => {
  el.classList.add('scroll-reveal');
  revealObserver.observe(el);
});

// Mouse parallax effect for hero section
document.addEventListener('mousemove', (e) => {
  const mouseX = e.clientX / window.innerWidth - 0.5;
  const mouseY = e.clientY / window.innerHeight - 0.5;
  
  // Apply mouse parallax to floating elements
  document.querySelectorAll('.floating-element').forEach((element, index) => {
    const speed = (index + 1) * 0.5;
    const xOffset = mouseX * speed * 20;
    const yOffset = mouseY * speed * 20;
    
    element.style.transform += ` translate(${xOffset}px, ${yOffset}px)`;
  });
  
  // Apply subtle mouse parallax to service cards
  document.querySelectorAll('.service-card').forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const speed = 0.3;
      const xOffset = mouseX * speed * 10 * (index % 2 === 0 ? 1 : -1);
      const yOffset = mouseY * speed * 10;
      
      card.style.transform += ` translate(${xOffset}px, ${yOffset}px)`;
    }
  });
});

// Intersection Observer for better performance
const parallaxObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-viewport');
    } else {
      entry.target.classList.remove('in-viewport');
    }
  });
}, { threshold: 0.1 });

// Observe sections for parallax optimization
document.querySelectorAll('.services, .stats, .about, .portfolio, .testimonials').forEach(section => {
  parallaxObserver.observe(section);
});

// Enhanced scroll-triggered animations with stagger
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const children = entry.target.querySelectorAll('.service-card, .stat-item, .highlight-item, .portfolio-item, .testimonial-card');
      children.forEach((child, index) => {
        setTimeout(() => {
          child.classList.add('animate-in');
        }, index * 100);
      });
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.services, .stats, .about, .portfolio, .testimonials').forEach(section => {
  staggerObserver.observe(section);
});
