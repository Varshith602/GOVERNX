/* ============================================
   GOVERNX - 3D Cybersecurity Animations
   ============================================ */

let heroScene, heroCamera, heroRenderer, heroParticles, heroAnimationId;
let isHeroVisible = true;

function initHero3D() {
  const canvas = document.getElementById('hero-3d-canvas');
  if (!canvas) return;

  heroScene = new THREE.Scene();
  heroCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  heroRenderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  heroRenderer.setSize(window.innerWidth, window.innerHeight);
  heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const particleCount = 1200;
  const positions = new Float32Array(particleCount * 3);
  const velocities = [];
  const spread = 18;

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
    velocities.push({
      x: (Math.random() - 0.5) * 0.015,
      y: (Math.random() - 0.5) * 0.015,
      z: (Math.random() - 0.5) * 0.015,
    });
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0x00d4ff,
    size: 0.04,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true,
  });

  heroParticles = new THREE.Points(geometry, material);
  heroScene.add(heroParticles);

  const connectionMaterial = new THREE.LineBasicMaterial({
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.08,
  });
  const connectionGeometry = new THREE.BufferGeometry();
  const connectionLines = new THREE.LineSegments(connectionGeometry, connectionMaterial);
  heroScene.add(connectionLines);

  heroCamera.position.z = 8;

  const ambientLight = new THREE.AmbientLight(0x404040, 2);
  heroScene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0x00d4ff, 1);
  directionalLight.position.set(5, 5, 5);
  heroScene.add(directionalLight);

  function animate() {
    heroAnimationId = requestAnimationFrame(animate);

    if (!isHeroVisible) return;

    const posArray = heroParticles.geometry.attributes.position.array;
    const connectionPositions = [];

    for (let i = 0; i < particleCount; i++) {
      posArray[i * 3] += velocities[i].x;
      posArray[i * 3 + 1] += velocities[i].y;
      posArray[i * 3 + 2] += velocities[i].z;

      if (Math.abs(posArray[i * 3]) > spread / 2) velocities[i].x *= -1;
      if (Math.abs(posArray[i * 3 + 1]) > spread / 2) velocities[i].y *= -1;
      if (Math.abs(posArray[i * 3 + 2]) > spread / 2) velocities[i].z *= -1;
    }

    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = posArray[i * 3] - posArray[j * 3];
        const dy = posArray[i * 3 + 1] - posArray[j * 3 + 1];
        const dz = posArray[i * 3 + 2] - posArray[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < 1.2) {
          connectionPositions.push(
            posArray[i * 3], posArray[i * 3 + 1], posArray[i * 3 + 2],
            posArray[j * 3], posArray[j * 3 + 1], posArray[j * 3 + 2]
          );
        }
      }
    }

    connectionLines.geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(connectionPositions, 3)
    );

    heroParticles.rotation.y += 0.0015;
    heroParticles.rotation.x += 0.0008;
    connectionLines.rotation.y = heroParticles.rotation.y;
    connectionLines.rotation.x = heroParticles.rotation.x;

    heroRenderer.render(heroScene, heroCamera);
  }

  animate();

  window.addEventListener('resize', onWindowResize);
}

function initAuth3D() {
  const canvas = document.getElementById('auth-3d-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const particleCount = 600;
  const positions = new Float32Array(particleCount * 3);
  const velocities = [];
  const spread = 14;

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
    velocities.push({
      x: (Math.random() - 0.5) * 0.012,
      y: (Math.random() - 0.5) * 0.012,
      z: (Math.random() - 0.5) * 0.012,
    });
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0x00d4ff,
    size: 0.05,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  camera.position.z = 7;

  function animate() {
    requestAnimationFrame(animate);

    const posArray = particles.geometry.attributes.position.array;

    for (let i = 0; i < particleCount; i++) {
      posArray[i * 3] += velocities[i].x;
      posArray[i * 3 + 1] += velocities[i].y;
      posArray[i * 3 + 2] += velocities[i].z;

      if (Math.abs(posArray[i * 3]) > spread / 2) velocities[i].x *= -1;
      if (Math.abs(posArray[i * 3 + 1]) > spread / 2) velocities[i].y *= -1;
      if (Math.abs(posArray[i * 3 + 2]) > spread / 2) velocities[i].z *= -1;
    }

    particles.rotation.y += 0.001;
    renderer.render(scene, camera);
  }

  animate();
}

function initDashboard3D() {
  const canvas = document.getElementById('dashboard-3d-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const particleCount = 800;
  const positions = new Float32Array(particleCount * 3);
  const velocities = [];
  const spread = 20;

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
    velocities.push({
      x: (Math.random() - 0.5) * 0.01,
      y: (Math.random() - 0.5) * 0.01,
      z: (Math.random() - 0.5) * 0.01,
    });
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0x00d4ff,
    size: 0.04,
    transparent: true,
    opacity: 0.7,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  camera.position.z = 10;

  function animate() {
    requestAnimationFrame(animate);

    const posArray = particles.geometry.attributes.position.array;

    for (let i = 0; i < particleCount; i++) {
      posArray[i * 3] += velocities[i].x;
      posArray[i * 3 + 1] += velocities[i].y;
      posArray[i * 3 + 2] += velocities[i].z;

      if (Math.abs(posArray[i * 3]) > spread / 2) velocities[i].x *= -1;
      if (Math.abs(posArray[i * 3 + 1]) > spread / 2) velocities[i].y *= -1;
      if (Math.abs(posArray[i * 3 + 2]) > spread / 2) velocities[i].z *= -1;
    }

    particles.rotation.y += 0.001;
    renderer.render(scene, camera);
  }

  animate();
}

function onWindowResize() {
  if (heroCamera && heroRenderer) {
    heroCamera.aspect = window.innerWidth / window.innerHeight;
    heroCamera.updateProjectionMatrix();
    heroRenderer.setSize(window.innerWidth, window.innerHeight);
  }
}

function init3DCards() {
  document.querySelectorAll('.stat-card, .chart-card, .compliance-card, .dashboard-card, .alert-item, .feature-card, .team-card, .roadmap-card, .contact-info-card, .mv-card, .auth-card').forEach(card => {
    card.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.4s ease';
    card.addEventListener('mousemove', handleCardMouseMove);
    card.addEventListener('mouseleave', handleCardMouseLeave);
  });
}

function handleCardMouseMove(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((y - centerY) / centerY) * -4;
  const rotateY = ((x - centerX) / centerX) * 4;

  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  card.style.boxShadow = '0 16px 32px rgba(0, 0, 0, 0.3), 0 0 15px rgba(0, 212, 255, 0.1)';
}

function handleCardMouseLeave(e) {
  const card = e.currentTarget;
  card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  card.style.boxShadow = '';
}

function init3DButtonEffects() {
  document.querySelectorAll('.btn-gradient, .btn-outline-cyan, .btn-report').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      btn.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.stat-card, .chart-card, .compliance-card, .dashboard-card, .feature-card, .team-card, .roadmap-card, .contact-info-card, .mv-card, .alert-item, .auth-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('hero-3d-canvas')) {
    initHero3D();
  }
  if (document.getElementById('auth-3d-canvas')) {
    initAuth3D();
  }
  if (document.getElementById('dashboard-3d-canvas')) {
    initDashboard3D();
  }
  init3DCards();
  init3DButtonEffects();
  initScrollAnimations();
});

