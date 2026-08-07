/* ============================================
   GOVERNX - Animated Counter System
   ============================================ */

// Counter animation module
const CounterManager = {
  // Track which counters have been animated
  animated: new Set(),

  // Initialize all counters on the page
  init() {
    // Find all elements with counter class or data-counter attribute
    const counters = document.querySelectorAll('.counter, [data-counter]');
    
    if (counters.length === 0) return;

    // Setup IntersectionObserver for scroll-triggered animation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5,
      rootMargin: '0px 0px -50px 0px'
    });

    counters.forEach(counter => observer.observe(counter));
  },

  // Animate a single counter element
  animateCounter(element) {
    // Skip if already animated
    if (this.animated.has(element)) return;
    this.animated.add(element);

    // Get target value
    const target = parseFloat(element.getAttribute('data-target') || element.getAttribute('data-counter') || element.textContent.replace(/[^0-9.]/g, ''));
    
    // Get suffix and prefix
    const suffix = element.getAttribute('data-suffix') || '';
    const prefix = element.getAttribute('data-prefix') || '';
    
    // Get duration
    const duration = parseInt(element.getAttribute('data-duration')) || 2000;
    
    // Get decimals
    const decimals = parseInt(element.getAttribute('data-decimals')) || 0;

    // Start value
    const start = 0;
    const startTime = performance.now();

    // Animation function
    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (easeOutCubic)
      const eased = 1 - Math.pow(1 - progress, 3);
      
      // Calculate current value
      const current = start + (target - start) * eased;
      
      // Format the number
      const formatted = current.toFixed(decimals);
      
      // Update element
      element.textContent = prefix + formatted + suffix;
      
      // Continue animation if not complete
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        // Ensure final value is exact
        element.textContent = prefix + target.toFixed(decimals) + suffix;
      }
    };

    requestAnimationFrame(updateCounter);
  },

  // Reset all counters (useful for re-triggering)
  reset() {
    this.animated.clear();
    this.init();
  }
};

// Initialize counters when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  CounterManager.init();
});

// Re-initialize when AOS animations complete
document.addEventListener('aos:in', (e) => {
  const counters = e.detail?.element?.querySelectorAll?.('.counter, [data-counter]');
  if (counters) {
    counters.forEach(counter => CounterManager.animateCounter(counter));
  }
});