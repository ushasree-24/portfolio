// Initialize Lucide Icons
lucide.createIcons();

/* ==========================================================================
   PARTICLE CANVAS BACKGROUND
   ========================================================================== */
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let maxParticles = 80;
const connectionDistance = 120;

// Set canvas dimensions
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  // Adjust particle density based on screen size
  if (window.innerWidth < 768) {
    maxParticles = 30;
  } else {
    maxParticles = 80;
  }
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Particle Class
class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    // Slow, professional movement
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 2 + 1;
    // Mix of blue and subtle beige particles
    const rand = Math.random();
    if (rand < 0.6) {
      this.color = 'rgba(59, 130, 246, 0.4)'; // Blue
    } else if (rand < 0.9) {
      this.color = 'rgba(229, 217, 208, 0.35)'; // Beige
    } else {
      this.color = 'rgba(255, 255, 255, 0.3)'; // White
    }
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // Wrap around boundaries
    if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
    if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

// Initialize particles
function initParticles() {
  particles = [];
  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }
}
initParticles();

// Particle Animation Loop
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#0b0f19');
  grad.addColorStop(1, '#070a10');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Update and draw connections
  for (let i = 0; i < particles.length; i++) {
    const p1 = particles[i];
    p1.update();
    p1.draw();

    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dx = p1.x - p2.x;
      const dy = p1.y - p2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < connectionDistance) {
        const opacity = (1 - dist / connectionDistance) * 0.15;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ==========================================================================
   TYPING EFFECT
   ========================================================================== */
const typingElement = document.getElementById('typing-text');
const phrases = [
  "Full Stack Developer",
  "Building Secure Applications",
  "Cybersecurity Enthusiast",
  "Problem Solver",
  "AI Enthusiast"
];
let phraseIndex = 0;
let characterIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeAnimation() {
  const currentPhrase = phrases[phraseIndex];
  
  if (isDeleting) {
    typingElement.textContent = currentPhrase.substring(0, characterIndex - 1);
    characterIndex--;
    typeSpeed = 40; // Faster deleting
  } else {
    typingElement.textContent = currentPhrase.substring(0, characterIndex + 1);
    characterIndex++;
    typeSpeed = 80; // Standard typing speed
  }

  // Handle typing phases
  if (!isDeleting && characterIndex === currentPhrase.length) {
    typeSpeed = 2200; // Pause at end of text
    isDeleting = true;
  } else if (isDeleting && characterIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typeSpeed = 400; // Pause before starting new word
  }

  setTimeout(typeAnimation, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeAnimation, 1000);
});

/* ==========================================================================
   STICKY HEADER & NAVIGATION ACTIVE HIGHLIGHT
   ========================================================================== */
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  // Sticky Navbar background toggler
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Scrollspy: update navbar active states
  let currentActive = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    // Match offset adjustments
    if (window.scrollY >= (sectionTop - 150)) {
      currentActive = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href').slice(1);
    if (href === currentActive) {
      link.classList.add('active');
    }
  });
});

/* ==========================================================================
   MOBILE MENU TOGGLE
   ========================================================================== */
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const menuIcon = document.getElementById('menu-icon');

mobileToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  const isOpen = navMenu.classList.contains('open');
  
  if (isOpen) {
    menuIcon.setAttribute('data-lucide', 'x');
  } else {
    menuIcon.setAttribute('data-lucide', 'menu');
  }
  lucide.createIcons();
});

// Close mobile menu on clicking links
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuIcon.setAttribute('data-lucide', 'menu');
    lucide.createIcons();
  });
});

/* ==========================================================================
   SCROLL REVEAL & SKILLS PROGRESS ANIMATION
   ========================================================================== */
const revealElements = document.querySelectorAll('.reveal');
const skillBars = document.querySelectorAll('.skill-bar-fill');

const observerOptions = {
  root: null,
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      
      // If skills card container is active, trigger skill bars
      if (entry.target.id === 'skills') {
        animateSkillBars();
      }
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach(el => observer.observe(el));

function animateSkillBars() {
  skillBars.forEach(bar => {
    const percent = bar.getAttribute('data-percent');
    bar.style.width = percent;
  });
}

/* ==========================================================================
   MOCK CONTACT FORM SUBMISSION
   ========================================================================== */
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formSuccess = document.getElementById('form-success');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Visual Feedback of sending
  submitBtn.disabled = true;
  const originalBtnText = submitBtn.innerHTML;
  submitBtn.innerHTML = `Sending... <i data-lucide="loader" class="spin"></i>`;
  lucide.createIcons();
  
  // Simulate network delay
  setTimeout(() => {
    // Show success message
    formSuccess.style.display = 'flex';
    contactForm.reset();
    
    // Reset button
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalBtnText;
    lucide.createIcons();
    
    // Hide message after 5 seconds
    setTimeout(() => {
      formSuccess.style.display = 'none';
    }, 5000);
  }, 1800);
});

/* ==========================================================================
   MOCK RESUME DOWNLOAD
   ========================================================================== */
const downloadBtn = document.getElementById('download-resume-btn');
downloadBtn.addEventListener('click', (e) => {
  e.preventDefault();
  
  // Create virtual link to download a custom text summary resume file
  const resumeContent = `MOLUGURI USHASREE
Email: usham2409@gmail.com
LinkedIn: https://in.linkedin.com/in/moluguri-ushasree
GitHub: https://github.com/ushasree-24

==================================================
PROFESSIONAL SUMMARY
==================================================
Passionate Full-Stack Developer and Cybersecurity Enthusiast focused on building modern, scalable, and user-friendly web applications. Skilled in the MERN stack with a strong dedication to code safety, secure structures, and clean coding principles.

==================================================
EDUCATION
==================================================
Kamala Institute of Technology and Science
Bachelor of Technology, Computer Science Engineering
Expected Graduation: 2027

==================================================
SKILLS
==================================================
- Frontend: HTML5, CSS3, JavaScript, React, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MySQL, MongoDB
- Tools: Git, GitHub, REST APIs, VS Code
- Fundamentals: OOP, Problem Solving, Responsive UI Design

==================================================
PROJECTS
==================================================
1. Justice Connect - Domestic Violence Support & Legal Help Portal
- Built a secure full-stack MERN portal to support individuals facing domestic abuse.
- Implemented user authorization (JWT), secure complaint logging, crisis SOS alerts, administrative tracking interface, and legal resource databases.
- Tech: MongoDB, Express.js, React.js, Node.js (MERN), Bootstrap, CSS3, JWT.

2. Wallet Wise - Personal Expense Tracker
- Developed a client-side finance planner to track daily spend categories and manage limits.
- Tech: HTML5, CSS3, JavaScript, LocalStorage.
`;

  const blob = new Blob([resumeContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Ushasree_Moluguri_Resume.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});
