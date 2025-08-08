// Navbar mobile toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Smooth scroll for nav links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navLinks.classList.remove('active'); // close mobile menu on click

    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Modals
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLogin = document.getElementById('closeLogin');
const closeSignup = document.getElementById('closeSignup');

loginBtn.addEventListener('click', () => {
  loginModal.classList.add('active');
  loginModal.setAttribute('aria-hidden', 'false');
});

signupBtn.addEventListener('click', () => {
  signupModal.classList.add('active');
  signupModal.setAttribute('aria-hidden', 'false');
});

closeLogin.addEventListener('click', () => {
  loginModal.classList.remove('active');
  loginModal.setAttribute('aria-hidden', 'true');
});

closeSignup.addEventListener('click', () => {
  signupModal.classList.remove('active');
  signupModal.setAttribute('aria-hidden', 'true');
});

// Close modals when clicking outside modal-content
window.addEventListener('click', e => {
  if (e.target === loginModal) {
    loginModal.classList.remove('active');
    loginModal.setAttribute('aria-hidden', 'true');
  }
  if (e.target === signupModal) {
    signupModal.classList.remove('active');
    signupModal.setAttribute('aria-hidden', 'true');
  }
});

// Optional: Add form submission handlers for demo
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Login submitted!');
  loginModal.classList.remove('active');
  loginModal.setAttribute('aria-hidden', 'true');
});

document.getElementById('signupForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Signup submitted!');
  signupModal.classList.remove('active');
  signupModal.setAttribute('aria-hidden', 'true');
});

// Contact form submit
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Message sent!');
  e.target.reset();
});
