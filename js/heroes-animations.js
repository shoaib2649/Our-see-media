/* ============================================
   HEROES OF [PODCAST NAME] - ANIMATION SYSTEM
   Professional JavaScript Animation Engine
   ============================================ */

class HeroesAnimationSystem {
  constructor() {
    this.particles = [];
    this.cursorTrails = [];
    this.isLoaded = false;
    this.scrollPosition = 0;
    
    this.init();
  }

  init() {
    this.setupLoadingAnimation();
    this.createParticles();
    this.setupScrollAnimations();
    this.setupInteractiveEffects();
    this.setupResizeObserver();
    this.startAnimations();
  }

  // Loading Animation
  setupLoadingAnimation() {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'heroes-loading';
    loadingOverlay.innerHTML = '<div class="loading-spinner"></div>';
    document.body.appendChild(loadingOverlay);

    window.addEventListener('load', () => {
      setTimeout(() => {
        loadingOverlay.classList.add('fade-out');
        this.isLoaded = true;
      }, 1000);
    });
  }

  // Particle System
  createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'heroes-particles';
    document.querySelector('.heroes-hero')?.prepend(particlesContainer);

    const particleCount = window.innerWidth < 768 ? 30 : 60;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = `particle ${Math.random() > 0.8 ? 'large' : Math.random() < 0.2 ? 'small' : ''}`;
      
      // Random properties
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      particle.style.animationDuration = `${8 + Math.random() * 10}s`;
      particle.style.opacity = `${0.3 + Math.random() * 0.7}`;
      
      particlesContainer.appendChild(particle);
      this.particles.push(particle);
    }
  }

  // Scroll-triggered Animations
  setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.scroll-animation');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('visible')) {
          entry.target.classList.add('visible');
          
          // Add entrance animation based on position
          const rect = entry.target.getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          const windowCenter = window.innerHeight / 2;
          
          if (center < windowCenter) {
            entry.target.style.animationDelay = '0.1s';
          } else if (center < windowCenter * 1.5) {
            entry.target.style.animationDelay = '0.3s';
          } else {
            entry.target.style.animationDelay = '0.5s';
          }
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
      observer.observe(element);
    });
  }

  // Interactive Effects
  setupInteractiveEffects() {
    // Cursor trail effect
    document.addEventListener('mousemove', (e) => {
      if (Math.random() > 0.7) { // Random trail creation
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.left = `${e.clientX}px`;
        trail.style.top = `${e.clientY}px`;
        trail.style.backgroundColor = `rgba(212, 175, 55, ${0.3 + Math.random() * 0.3})`;
        trail.style.width = `${5 + Math.random() * 10}px`;
        trail.style.height = trail.style.width;
        
        document.body.appendChild(trail);
        this.cursorTrails.push(trail);

        setTimeout(() => {
          if (trail.parentNode) {
            trail.remove();
            this.cursorTrails = this.cursorTrails.filter(t => t !== trail);
          }
        }, 2000);
      }
    });

    // Video card hover effects
    const videoCards = document.querySelectorAll('.heroes-video-card');
    videoCards.forEach((card, index) => {
      card.addEventListener('mouseenter', () => {
        this.animateVideoCard(card, 'enter');
      });

      card.addEventListener('mouseleave', () => {
        this.animateVideoCard(card, 'leave');
      });
    });
  }

  animateVideoCard(card, type) {
    const thumbnail = card.querySelector('.video-thumbnail');
    const overlay = card.querySelector('.play-overlay');
    const title = card.querySelector('.video-title');

    if (type === 'enter') {
      // Hover animation
      card.style.transform = 'translateY(-10px) scale(1.02)';
      card.style.boxShadow = '0 30px 80px rgba(0, 0, 0, 0.7), 0 0 40px rgba(212, 175, 55, 0.2)';
      
      if (thumbnail) {
        thumbnail.style.transform = 'scale(1.1)';
      }
      
      if (overlay) {
        overlay.style.opacity = '1';
        overlay.style.transform = 'translate(-50%, -50%) scale(1)';
      }
      
      if (title) {
        title.style.color = 'rgba(212, 175, 55, 0.8)';
      }
    } else {
      // Leave animation
      card.style.transform = 'translateY(0) scale(1)';
      card.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.5)';
      
      if (thumbnail) {
        thumbnail.style.transform = 'scale(1)';
      }
      
      if (overlay) {
        overlay.style.opacity = '0';
        overlay.style.transform = 'translate(-50%, -50%) scale(0.8)';
      }
      
      if (title) {
        title.style.color = 'var(--heading-color)';
      }
    }
  }

  // Resize Observer
  setupResizeObserver() {
    const resizeObserver = new ResizeObserver(() => {
      this.handleResize();
    });
    
    resizeObserver.observe(document.body);
  }

  handleResize() {
    // Update particle system based on window size
    const particleContainer = document.querySelector('.heroes-particles');
    if (particleContainer) {
      const currentCount = particleContainer.children.length;
      const targetCount = window.innerWidth < 768 ? 30 : 60;

      if (currentCount < targetCount) {
        const needed = targetCount - currentCount;
        for (let i = 0; i < needed; i++) {
          const particle = document.createElement('div');
          particle.className = `particle ${Math.random() > 0.8 ? 'large' : Math.random() < 0.2 ? 'small' : ''}`;
          particle.style.left = `${Math.random() * 100}vw`;
          particle.style.animationDelay = `${Math.random() * 5}s`;
          particle.style.animationDuration = `${8 + Math.random() * 10}s`;
          particle.style.opacity = `${0.3 + Math.random() * 0.7}`;
          particleContainer.appendChild(particle);
          this.particles.push(particle);
        }
      } else if (currentCount > targetCount) {
        const extra = currentCount - targetCount;
        for (let i = 0; i < extra; i++) {
          const particle = particleContainer.lastChild;
          if (particle) {
            particle.remove();
            this.particles.pop();
          }
        }
      }
    }
  }

  // Start all animations
  startAnimations() {
    // Parallax effect on scroll
    window.addEventListener('scroll', () => {
      this.scrollPosition = window.pageYOffset;
      this.updateParallax();
    });

    // Add entrance animations
    setTimeout(() => {
      this.addEntranceAnimations();
    }, 1000);
  }

  updateParallax() {
    const heroContent = document.querySelector('.heroes-hero-content');
    const particles = document.querySelector('.heroes-particles');

    if (heroContent && this.scrollPosition < window.innerHeight) {
      const translateY = this.scrollPosition * 0.5;
      heroContent.style.transform = `translateY(${translateY}px)`;
      heroContent.style.opacity = 1 - (this.scrollPosition / window.innerHeight);
    }

    if (particles && this.scrollPosition < window.innerHeight) {
      const translateY = this.scrollPosition * 0.3;
      particles.style.transform = `translateY(${translateY}px)`;
      particles.style.opacity = 1 - (this.scrollPosition / window.innerHeight);
    }
  }

  addEntranceAnimations() {
    const elements = document.querySelectorAll('.heroes-video-card');
    elements.forEach((element, index) => {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0) scale(1)';
      element.style.transitionDelay = `${index * 0.1}s`;
    });
  }

  // Performance optimization
  cleanup() {
    this.cursorTrails.forEach(trail => trail.remove());
    this.cursorTrails = [];
    this.particles.forEach(particle => particle.remove());
    this.particles = [];
  }
}

// Global video player
class VideoPlayer {
  constructor() {
    this.currentVideo = null;
    this.setupVideoPlayers();
  }

  setupVideoPlayers() {
    const videoCards = document.querySelectorAll('.heroes-video-card');
    
    videoCards.forEach(card => {
      const thumbnail = card.querySelector('.video-thumbnail');
      const overlay = card.querySelector('.play-overlay');
      
      if (overlay) {
        overlay.addEventListener('click', (e) => {
          e.stopPropagation();
          this.playVideo(card);
        });
      }
      
      if (thumbnail) {
        thumbnail.addEventListener('click', () => {
          this.playVideo(card);
        });
      }
    });
  }

  playVideo(card) {
    const videoId = card.dataset.videoId;
    const thumbnail = card.querySelector('.video-thumbnail');
    const overlay = card.querySelector('.play-overlay');

    // Remove previous video
    if (this.currentVideo) {
      this.currentVideo.pause();
      this.currentVideo.remove();
    }

    // Create new video element
    const video = document.createElement('video');
    video.src = `asset/videos/heroes-${videoId}.mp4`;
    video.controls = true;
    video.autoplay = true;
    video.style.position = 'absolute';
    video.style.top = '0';
    video.style.left = '0';
    video.style.width = '100%';
    video.style.height = '100%';
    video.style.objectFit = 'cover';

    // Replace thumbnail with video
    const thumbnailWrapper = card.querySelector('.video-thumbnail-wrapper');
    thumbnailWrapper.appendChild(video);
    thumbnail.style.display = 'none';
    overlay.style.display = 'none';

    this.currentVideo = video;

    video.addEventListener('ended', () => {
      this.currentVideo.remove();
      this.currentVideo = null;
      thumbnail.style.display = 'block';
      overlay.style.display = 'flex';
    });

    video.addEventListener('pause', () => {
      if (!video.ended) {
        video.play();
      }
    });
  }
}

// Smooth scroll behavior
class SmoothScroll {
  constructor() {
    this.setupSmoothScroll();
  }

  setupSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
}

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Wait for DOM to be fully ready
  setTimeout(() => {
    try {
      const animationSystem = new HeroesAnimationSystem();
      const videoPlayer = new VideoPlayer();
      const smoothScroll = new SmoothScroll();

      // Make animation system available globally for debugging
      window.animationSystem = animationSystem;
      
      console.log('Heroes Launch Animation System initialized');
    } catch (error) {
      console.error('Error initializing animation system:', error);
    }
  }, 100);
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (window.animationSystem) {
    window.animationSystem.cleanup();
  }
});
