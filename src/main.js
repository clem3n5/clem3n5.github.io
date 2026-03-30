/**
 * Paul Peter - Portfolio Logic
 * Focus: Smooth scroll animations and clean interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initNavScroll();
  initSmoothScroll();
  initProjectAccordion();
  initCustomCursor();
  initMagneticButtons();
  // initParallax(); // Deaktiviert, um das Bildspringen zu verhindern
  initTilt();
  initBackToTop();
  initLegalModals();
});

/**
 * Intersection Observer for revealing elements on scroll
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -10% 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);
  
  revealElements.forEach(el => observer.observe(el));
}

/**
 * Handle navigation styling on scroll
 */
function initNavScroll() {
  const nav = document.querySelector('.nav');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

/**
 * Smooth scrolling for anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    // Skip legal links to prevent jumping to top
    if (anchor.id === 'open-impressum' || anchor.id === 'open-privacy') return;

    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      
      if (targetId === '#') {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        return;
      }
      
      const target = document.querySelector(targetId);
      if (target) {
        const navHeight = document.querySelector('.nav').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Project Accordion Logic
 */
function initProjectAccordion() {
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    const mainInfo = card.querySelector('.project-main-info');
    const details = card.querySelector('.project-details');
    const btnText = card.querySelector('.btn-text');

    if (!mainInfo || !details) return;

    mainInfo.addEventListener('click', () => {
      const isExpanded = card.classList.toggle('is-expanded');
      
      // Update ARIA
      mainInfo.setAttribute('aria-expanded', isExpanded);
      details.setAttribute('aria-hidden', !isExpanded);
      
      // Update Button Text
      if (btnText) {
        btnText.innerHTML = isExpanded 
          ? 'Details schließen <span class="icon">↓</span>' 
          : 'Details anzeigen <span class="icon">↓</span>';
      }

      // Smooth scroll to card if it's expanded and out of view
      if (isExpanded) {
        setTimeout(() => {
          const rect = card.getBoundingClientRect();
          if (rect.top < 100) {
            const navHeight = document.querySelector('.nav').offsetHeight;
            window.scrollTo({
              top: window.pageYOffset + rect.top - navHeight - 20,
              behavior: 'smooth'
            });
          }
        }, 400); // Wait for transition
      }
    });

    // Keyboard support
    mainInfo.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        mainInfo.click();
      }
    });
  });
}

/**
 * Legal Modals Logic
 */
function initLegalModals() {
  const openImpressum = document.getElementById('open-impressum');
  const openPrivacy = document.getElementById('open-privacy');
  const modalImpressum = document.getElementById('modal-impressum');
  const modalPrivacy = document.getElementById('modal-privacy');
  const closeButtons = document.querySelectorAll('.modal-close');
  const overlays = document.querySelectorAll('.modal-overlay');

  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.add('is-active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Restore scrolling
  };

  if (openImpressum) {
    openImpressum.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(modalImpressum);
    });
  }

  if (openPrivacy) {
    openPrivacy.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(modalPrivacy);
    });
  }

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      closeModal(modal);
    });
  });

  overlays.forEach(overlay => {
    overlay.addEventListener('click', () => {
      const modal = overlay.closest('.modal');
      closeModal(modal);
    });
  });

  // Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal.is-active');
      if (activeModal) closeModal(activeModal);
    }
  });
}

/**
 * Custom Cursor Logic
 */
function initCustomCursor() {
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  const links = document.querySelectorAll('a, button, .project-main-info, .nav-brand');

  if (!cursor || !follower) return;

  document.addEventListener('mousemove', (e) => {
    // Show elements and add active class on first movement
    if (cursor.style.opacity === '0' || !document.body.classList.contains('custom-cursor-active')) {
      cursor.style.opacity = '1';
      follower.style.opacity = '1';
      document.body.classList.add('custom-cursor-active');
    }

    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    follower.style.left = e.clientX + 'px';
    follower.style.top = e.clientY + 'px';
  });

  links.forEach(link => {
    link.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    });
    link.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    });
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
    document.body.classList.remove('custom-cursor-active');
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '1';
    document.body.classList.add('custom-cursor-active');
  });
}

/**
 * Magnetic Button Effect
 */
function initMagneticButtons() {
  const magneticElements = document.querySelectorAll('.btn, .nav-link, .nav-brand');
  
  magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    el.addEventListener('mouseleave', () => {
      el.style.transform = `translate(0, 0)`;
    });
  });
}

/**
 * Parallax Effect for Project Images
 */
function initParallax() {
  const images = document.querySelectorAll('.project-image');
  
  const handleParallax = () => {
    images.forEach(img => {
      const rect = img.parentElement.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      if (rect.top < windowHeight && rect.bottom > 0) {
        const distance = windowHeight - rect.top;
        const percentage = distance / (windowHeight + rect.height);
        const yPos = (percentage - 0.5) * 40; // Adjust for intensity
        img.style.transform = `translateY(${yPos}px) scale(1.1)`;
      }
    });
  };

  window.addEventListener('scroll', handleParallax);
  handleParallax(); // Initial call
}

/**
 * Tilt & Parallax Effect for Profile Image
 */
function initTilt() {
  const profileContainer = document.querySelector('.profile-img-container');
  const bg = profileContainer?.querySelector('.profile-bg');
  const silhouette = profileContainer?.querySelector('.profile-silhouette');
  
  if (!profileContainer) return;

  profileContainer.addEventListener('mousemove', (e) => {
    const rect = profileContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Tilt effect for the container
    const rotateX = (y - centerY) / 60;
    const rotateY = (centerX - x) / 60;
    
    profileContainer.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;

    // Parallax effect for internal layers
    // Background moves less and in the same direction as the mouse
    if (bg) {
      const moveX = (x - centerX) / 25;
      const moveY = (y - centerY) / 25;
      bg.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
    }
    
    // Silhouette moves more and in the same direction for depth
    if (silhouette) {
      const moveX = (x - centerX) / 12;
      const moveY = (y - centerY) / 12;
      silhouette.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }
  });
  
  profileContainer.addEventListener('mouseleave', () => {
    profileContainer.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;
    
    if (bg) {
      bg.style.transform = `scale(1.1) translate(0, 0)`;
    }
    if (silhouette) {
      silhouette.style.transform = `translate(0, 0)`;
    }
  });
}

/**
 * Back to Top Button Logic
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
