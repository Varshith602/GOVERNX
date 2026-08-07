/* ============================================
   GOVERNX - Animated Particles Background
   ============================================ */

// Particle background system for hero sections
class ParticleBackground {
  constructor(canvasId, options = {}) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: null, y: null };
    this.options = {
      count: options.count || 80,
      color: options.color || '#00d4ff',
      lineColor: options.lineColor || 'rgba(0, 212, 255, 0.2)',
      particleRadius: options.particleRadius || 2,
      particleSpeed: options.particleSpeed || 0.5,
      lineDistance: options.lineDistance || 150,
      ...options
    };

    this.init();
  }

  // Initialize the particle system
  init() {
    this.setupCanvas();
    this.createParticles();
    this.bindEvents();
    this.animate();
    this.handleResize();
  }

  // Setup canvas with proper dimensions
  setupCanvas() {
    const resizeCanvas = () => {
      this.canvas.width = this.canvas.parentElement.offsetWidth;
      this.canvas.height = this.canvas.parentElement.offsetHeight;
      this.width = this.canvas.width;
      this.height = this.canvas.height;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }

  // Create particle objects
  createParticles() {
    for (let i = 0; i < this.options.count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * this.options.particleSpeed * 2,
        vy: (Math.random() - 0.5) * this.options.particleSpeed * 2,
        radius: Math.random() * this.options.particleRadius + 1,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
  }

  // Bind mouse and touch events
  bindEvents() {
    // Mouse interaction
    window.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });

    window.addEventListener('mouseout', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });

    // Touch interaction
    window.addEventListener('touchmove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.touches[0].clientX - rect.left;
      this.mouse.y = e.touches[0].clientY - rect.top;
    });

    window.addEventListener('touchend', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });
  }

  // Draw a single particle
  drawParticle(particle) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.options.color;
    ctx.globalAlpha = particle.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Draw connection lines between nearby particles
  drawLines() {
    const ctx = this.ctx;
    
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const particle1 = this.particles[i];
        const particle2 = this.particles[j];
        
        const dx = particle1.x - particle2.x;
        const dy = particle1.y - particle2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < this.options.lineDistance) {
          const opacity = 1 - (distance / this.options.lineDistance);
          ctx.beginPath();
          ctx.moveTo(particle1.x, particle1.y);
          ctx.lineTo(particle2.x, particle2.y);
          ctx.strokeStyle = this.options.lineColor;
          ctx.globalAlpha = opacity * 0.5;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
      
      // Draw lines to mouse position
      if (this.mouse.x !== null) {
        const dx = particle1.x - this.mouse.x;
        const dy = particle1.y - this.mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 200) {
          const opacity = 1 - (distance / 200);
          ctx.beginPath();
          ctx.moveTo(particle1.x, particle1.y);
          ctx.lineTo(this.mouse.x, this.mouse.y);
          ctx.strokeStyle = this.options.lineColor;
          ctx.globalAlpha = opacity * 0.7;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  // Update particle positions
  updateParticles() {
    for (const particle of this.particles) {
      // Move particle
      particle.x += particle.vx;
      particle.y += particle.vy;
      
      // Bounce off edges
      if (particle.x < 0 || particle.x > this.width) {
        particle.vx *= -1;
      }
      
      if (particle.y < 0 || particle.y > this.height) {
        particle.vy *= -1;
      }
    }
  }

  // Animation loop
  animate() {
    const animateParticles = () => {
      this.ctx.clearRect(0, 0, this.width, this.height);
      
      // Draw lines first (behind particles)
      this.drawLines();
      
      // Draw particles
      this.particles.forEach(particle => this.drawParticle(particle));
      
      // Update positions
      this.updateParticles();
      
      // Request next frame
      this.animationFrame = requestAnimationFrame(animateParticles);
    };
    
    animateParticles();
  }

  // Handle window resize
  handleResize() {
    window.addEventListener('resize', () => {
      this.createParticles();
    });
  }

  // Stop animation
  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }
}

// Initialize particles when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize on all elements with the particles container class
  document.querySelectorAll('#particles-js').forEach(canvas => {
    new ParticleBackground(canvas.id);
  });
});