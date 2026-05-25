import gsap from 'gsap';

export function setupAnimations() {
  // Initial Nav animation
  gsap.from('#main-nav', {
    y: -100,
    opacity: 0,
    duration: 1.5,
    ease: 'power3.out'
  });

  // Hero animations
  gsap.from('.hero-content h1', { opacity: 0, y: 50, duration: 1.2, delay: 0.2, ease: 'power3.out' });
  gsap.from('.hero-content p', { opacity: 0, y: 30, duration: 1, delay: 0.5, ease: 'power3.out' });
  gsap.from('.cta-button', { opacity: 0, y: 20, duration: 0.8, delay: 0.8 });
  
  gsap.from('.floating-dish', { opacity: 0, scale: 0.9, duration: 1.5, ease: 'back.out(1.5)' });
  
  // Floating effect for Biryani
  gsap.to('.floating-dish', {
    y: 20,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  // Intersection Observer for scroll reveal
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Re-run observer when elements are added to DOM (since we inject innerHTML in main.js)
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el);
    });
  }, 100);
}

