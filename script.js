// Typing effect for hero section
const typingElement = document.querySelector('.typing');
const roles = [
  'Web Developer',
  'UI/UX Enthusiast',
  'JavaScript Lover',
  'React Specialist'
];
let roleIndex = 0;
let charIndex = 0;
let typing = true;

function typeRole() {
  if (!typingElement) return;
  const currentRole = roles[roleIndex];
  if (typing) {
    if (charIndex < currentRole.length) {
      typingElement.textContent += currentRole.charAt(charIndex);
      charIndex++;
      setTimeout(typeRole, 80);
    } else {
      typing = false;
      setTimeout(typeRole, 1200);
    }
  } else {
    if (charIndex > 0) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      setTimeout(typeRole, 40);
    } else {
      typing = true;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 400);
    }
  }
}
typeRole();

// Smooth scrolling for nav links
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').slice(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      e.preventDefault();
      window.scrollTo({
        top: targetSection.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// Fade-in and slide-in animations on scroll
function revealOnScroll() {
  const fadeEls = document.querySelectorAll('.fade-in');
  const slideEls = document.querySelectorAll('.slide-in');
  const projectCards = document.querySelectorAll('.project-card');
  const windowHeight = window.innerHeight;

  fadeEls.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 60) {
      el.classList.add('visible');
    }
  });
  slideEls.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 60) {
      el.classList.add('visible');
    }
  });
  projectCards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < windowHeight - 60) {
      card.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Skill bars animation on scroll
function animateSkills() {
  const skillsSection = document.querySelector('.skills');
  if (!skillsSection) return;
  const skillsTop = skillsSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;
  if (skillsTop < windowHeight - 60) {
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
      const percent = bar.getAttribute('data-skill');
      bar.style.width = percent + '%';
    });
  }
}
window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);

// Contact form validation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    // Name validation
    const name = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    if (!name.value.trim()) {
      nameError.textContent = 'Please enter your name.';
      valid = false;
    } else {
      nameError.textContent = '';
    }
    // Email validation
    const email = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      emailError.textContent = 'Please enter your email.';
      valid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      emailError.textContent = 'Please enter a valid email.';
      valid = false;
    } else {
      emailError.textContent = '';
    }
    // Message validation
    const message = document.getElementById('message');
    const messageError = document.getElementById('messageError');
    if (!message.value.trim()) {
      messageError.textContent = 'Please enter your message.';
      valid = false;
    } else {
      messageError.textContent = '';
    }
    // Success feedback
    const formSuccess = document.getElementById('formSuccess');
    if (valid) {
      formSuccess.textContent = 'Thank you for reaching out!';
      contactForm.reset();
      setTimeout(() => {
        formSuccess.textContent = '';
      }, 3500);
    } else {
      formSuccess.textContent = '';
    }
  });
}
