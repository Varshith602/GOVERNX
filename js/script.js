/* ============================================
   GOVERNX - Main JavaScript File
   ============================================ */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initNavbar();
  initScrollProgress();
  initBackToTop();
  initSmoothScroll();
  initTypingAnimation();
  initFAQ();
  initChatWidget();
  initSearch();
  initFormValidation();
  initNewsletterForm();
  initAOS();
});

/* ============================================
   Loading Screen
   ============================================ */
function initLoadingScreen() {
  const loadingScreen = document.getElementById('loading-screen');
  
  // Hide loading screen after page loads
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
          loadingScreen.style.display = 'none';
        }, 500);
      }
    }, 500);
  });

  // Fallback: hide after 3 seconds if load event doesn't fire
  setTimeout(() => {
    if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
      loadingScreen.classList.add('hidden');
      setTimeout(() => {
        loadingScreen.style.display = 'none';
      }, 500);
    }
  }, 3000);
}

/* ============================================
   Navbar Animation & Scrolling
   ============================================ */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  
  // Add scrolled class on scroll
  const handleScroll = () => {
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // Close mobile menu on link click
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        navbarCollapse.classList.remove('show');
      }
    });
  });

  // Set active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
}

/* ============================================
   Scroll Progress Bar
   ============================================ */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  
  window.addEventListener('scroll', () => {
    if (progressBar) {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      progressBar.style.width = scrollPercent + '%';
    }
  });
}

/* ============================================
   Back to Top Button
   ============================================ */
function initBackToTop() {
  const backToTop = document.getElementById('back-to-top');
  
  window.addEventListener('scroll', () => {
    if (backToTop) {
      if (window.scrollY > 300) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/* ============================================
   Smooth Scrolling
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      
      // Skip if href is just "#"
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/* ============================================
   Typing Animation
   ============================================ */
function initTypingAnimation() {
  const typingElement = document.querySelector('.typing-text');
  if (!typingElement) return;

  const phrases = JSON.parse(typingElement.getAttribute('data-phrases') || '["Cloud Security"]');
  const typeSpeed = parseInt(typingElement.getAttribute('data-type-speed')) || 100;
  const deleteSpeed = parseInt(typingElement.getAttribute('data-delete-speed')) || 50;
  const pauseDuration = parseInt(typingElement.getAttribute('data-pause')) || 2000;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    // Update text
    typingElement.textContent = currentPhrase.substring(0, charIndex);

    // Determine speed
    let speed = isDeleting ? deleteSpeed : typeSpeed;

    // If phrase is complete
    if (!isDeleting && charIndex === currentPhrase.length) {
      speed = pauseDuration;
      isDeleting = true;
    } 
    // If deletion is complete
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 500; // Pause before typing next phrase
    }

    setTimeout(type, speed);
  };

  type();
}

/* ============================================
   FAQ Accordion
   ============================================ */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      
      // Close other open FAQ items
      const allFAQItems = document.querySelectorAll('.faq-item');
      allFAQItems.forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
        }
      });
      
      // Toggle current FAQ item
      faqItem.classList.toggle('active');
    });
  });
}

/* ============================================
   Chat Widget
   ============================================ */
function initChatWidget() {
  const chatButton = document.getElementById('chat-button');
  const chatWindow = document.getElementById('chat-window');
  const chatClose = document.querySelector('.chat-close');
  const chatInput = document.querySelector('.chat-input input');
  const chatSend = document.querySelector('.chat-input button');
  const chatBody = document.querySelector('.chat-body');

  if (!chatButton || !chatWindow) return;

  // Toggle chat window
  chatButton.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
    if (chatWindow.classList.contains('open')) {
      chatInput?.focus();
    }
  });

  // Close chat window
  if (chatClose) {
    chatClose.addEventListener('click', () => {
      chatWindow.classList.remove('open');
    });
  }

  // Send message function
  const sendMessage = (message) => {
    if (!message.trim()) return;

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user';
    userMsg.textContent = message;
    chatBody.appendChild(userMsg);

    // Clear input
    chatInput.value = '';

    // Scroll to bottom
    chatBody.scrollTop = chatBody.scrollHeight;

    // Show typing indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'chat-message bot';
    typingIndicator.textContent = 'Typing...';
    chatBody.appendChild(typingIndicator);
    chatBody.scrollTop = chatBody.scrollHeight;

    // Simulate bot response
    setTimeout(() => {
      typingIndicator.remove();
      
      const botMsg = document.createElement('div');
      botMsg.className = 'chat-message bot';
      botMsg.textContent = getBotResponse(message);
      chatBody.appendChild(botMsg);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 1000 + Math.random() * 1000);
  };

  // Handle send button click
  if (chatSend) {
    chatSend.addEventListener('click', () => {
      sendMessage(chatInput.value);
    });
  }

  // Handle Enter key
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendMessage(chatInput.value);
      }
    });
  }
}

// Bot response logic
function getBotResponse(message) {
  const lowerMsg = message.toLowerCase();
  
  if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
    return 'Hello! Welcome to GovernX. How can I help you today?';
  } else if (lowerMsg.includes('pricing') || lowerMsg.includes('price')) {
    return 'Please visit our contact page to get pricing details for your organization.';
  } else if (lowerMsg.includes('feature')) {
    return 'GovernX offers cloud scanning, NIST mapping, risk calculation, compliance dashboards, and report generation. Check our Features page!';
  } else if (lowerMsg.includes('security')) {
    return 'Security is our top priority. GovernX continuously monitors your cloud infrastructure for vulnerabilities.';
  } else if (lowerMsg.includes('dashboard')) {
    return 'You can view the interactive dashboard by clicking on the Dashboard link in the navigation menu.';
  } else if (lowerMsg.includes('contact') || lowerMsg.includes('support')) {
    return 'Feel free to reach out via our contact page. We typically respond within 24 hours.';
  } else if (lowerMsg.includes('login') || lowerMsg.includes('account')) {
    return 'You can create an account or login using the buttons in the navigation bar.';
  } else {
    return 'Thank you for your message! One of our team members will get back to you soon. Meanwhile, feel free to explore the dashboard.';
  }
}

/* ============================================
   Search Functionality
   ============================================ */
function initSearch() {
  const searchInputs = document.querySelectorAll('.search-container input, .header-search input');
  
  searchInputs.forEach(input => {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        e.preventDefault();
        const query = input.value.trim();
        performSearch(query);
      }
    });
  });
}

// Perform site search
function performSearch(query) {
  const searchablePages = [
    { title: 'Home', url: 'index.html', content: 'Cloud Security Compliance Platform, dashboard, features' },
    { title: 'About', url: 'about.html', content: 'About GovernX, mission, vision, objectives, cloud security' },
    { title: 'Features', url: 'features.html', content: 'Cloud scanner, security gaps, NIST framework, risk calculator, compliance dashboard' },
    { title: 'Dashboard', url: 'dashboard.html', content: 'Compliance score, risk score, charts, activities, scan results' },
    { title: 'Contact', url: 'contact.html', content: 'Contact us, support, newsletter, location' },
    { title: 'Login', url: 'login.html', content: 'Login to GovernX account' },
    { title: 'Register', url: 'register.html', content: 'Create account, sign up, register' }
  ];

  const results = searchablePages.filter(page => {
    const searchable = (page.title + ' ' + page.content).toLowerCase();
    return searchable.includes(query.toLowerCase());
  });

  if (results.length > 0) {
    // Navigate to first result
    window.location.href = results[0].url;
  } else {
    alert('No results found for "' + query + '". Please try different keywords.');
  }
}

/* ============================================
   Form Validation
   ============================================ */
function initFormValidation() {
  // Login form validation
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      // Don't prevent default - let the form submit to the server
      const email = document.getElementById('login-email');
      const password = document.getElementById('login-password');
      let valid = true;

      // Validate email
      if (!email.value || !isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        valid = false;
      } else {
        clearError(email);
      }

      // Validate password
      if (!password.value || password.value.length < 6) {
        showError(password, 'Password must be at least 6 characters');
        valid = false;
      } else {
        clearError(password);
      }

      if (!valid) {
        e.preventDefault();
      }
    });
  }

  // Register form validation
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      // Don't prevent default - let the form submit to the server
      const name = document.getElementById('register-name');
      const email = document.getElementById('register-email');
      const password = document.getElementById('register-password');
      const confirmPassword = document.getElementById('register-confirm-password');
      const organization = document.getElementById('register-organization');
      let valid = true;

      // Validate name
      if (!name.value || name.value.length < 2) {
        showError(name, 'Please enter your full name');
        valid = false;
      } else {
        clearError(name);
      }

      // Validate email
      if (!email.value || !isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        valid = false;
      } else {
        clearError(email);
      }

      // Validate password
      if (!password.value || password.value.length < 6) {
        showError(password, 'Password must be at least 6 characters');
        valid = false;
      } else {
        clearError(password);
      }

      // Validate confirm password
      if (!confirmPassword.value || confirmPassword.value !== password.value) {
        showError(confirmPassword, 'Passwords do not match');
        valid = false;
      } else {
        clearError(confirmPassword);
      }

      // Validate organization
      if (!organization.value) {
        showError(organization, 'Please enter your organization name');
        valid = false;
      } else {
        clearError(organization);
      }

      if (!valid) {
        e.preventDefault();
      }
    });
  }

  // Contact form validation
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      // Don't prevent default - let the form submit to the server
      const name = document.getElementById('contact-name');
      const email = document.getElementById('contact-email');
      const company = document.getElementById('contact-company');
      const subject = document.getElementById('contact-subject');
      const message = document.getElementById('contact-message');
      let valid = true;

      // Validate name
      if (!name.value || name.value.length < 2) {
        showError(name, 'Please enter your name');
        valid = false;
      } else {
        clearError(name);
      }

      // Validate email
      if (!email.value || !isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        valid = false;
      } else {
        clearError(email);
      }

      // Validate message
      if (!message.value || message.value.length < 10) {
        showError(message, 'Message must be at least 10 characters');
        valid = false;
      } else {
        clearError(message);
      }

      if (!valid) {
        e.preventDefault();
      }
    });
  }
}

// Email validation helper
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show error message for form field
function showError(input, message) {
  const formGroup = input.closest('.mb-3');
  const existingError = formGroup.querySelector('.error-message');
  
  if (existingError) {
    existingError.textContent = message;
  } else {
    const error = document.createElement('div');
    error.className = 'error-message';
    error.style.cssText = 'color: #ef4444; font-size: 0.85rem; margin-top: 0.25rem;';
    error.textContent = message;
    formGroup.appendChild(error);
  }
  
  input.style.borderColor = '#ef4444';
  input.classList.add('is-invalid');
}

// Clear error message for form field
function clearError(input) {
  const formGroup = input.closest('.mb-3');
  const existingError = formGroup.querySelector('.error-message');
  
  if (existingError) {
    existingError.remove();
  }
  
  input.style.borderColor = '';
  input.classList.remove('is-invalid');
}

// Show success message
function showSuccessMessage(message) {
  const existingAlert = document.querySelector('.alert-success-custom');
  if (existingAlert) {
    existingAlert.remove();
  }
  
  const alert = document.createElement('div');
  alert.className = 'alert alert-success alert-success-custom';
  alert.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 9999; background: #10b981; color: white; border: none; border-radius: 10px; padding: 1rem 2rem; box-shadow: 0 4px 16px rgba(0,0,0,0.2); animation: fadeInUp 0.3s ease;';
  alert.textContent = message;
  document.body.appendChild(alert);
  
  setTimeout(() => {
    alert.style.opacity = '0';
    alert.style.transition = 'opacity 0.3s ease';
    setTimeout(() => alert.remove(), 300);
  }, 2000);
}

/* ============================================
   Newsletter Form
   ============================================ */
function initNewsletterForm() {
  const newsletterForm = document.querySelector('.newsletter-form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      
      if (emailInput && emailInput.value && isValidEmail(emailInput.value)) {
        showSuccessMessage('Subscribed successfully! Welcome to GovernX newsletter.');
        newsletterForm.reset();
      } else {
        alert('Please enter a valid email address.');
      }
    });
  }
}

/* ============================================
   AOS Animation Initialization
   ============================================ */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100
    });
  }
}