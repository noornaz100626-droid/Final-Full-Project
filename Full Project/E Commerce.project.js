// Slider Logic
const slides = document.querySelector('.slides');
const slide = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.arrow.right');
const prevBtn = document.querySelector('.arrow.left');
const dotsContainer = document.querySelector('.dots');

let index = 0;

// Create dots if dotsContainer exists
if (dotsContainer) {
  slide.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);
  });
}

const dots = document.querySelectorAll('.dots span');

// Function: Show slide
function showSlide(i) {
  index = (i + slide.length) % slide.length;
  slides.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

// Arrow navigation
if (nextBtn && prevBtn) {
  nextBtn.addEventListener('click', () => showSlide(index + 1));
  prevBtn.addEventListener('click', () => showSlide(index - 1));
}

// Dot navigation
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

// Auto Slide
setInterval(() => showSlide(index + 1), 5000);

// Navbar Toggle for Mobile
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const dropdowns = document.querySelectorAll('.dropdown');

function isMobile() {
  return window.innerWidth <= 900;
}

function setMenuIcon(open) {
  const icon = menuBtn?.querySelector('i');
  if (!icon) return;
  icon.classList.toggle('fa-bars', !open);
  // Font Awesome 6 close icon
  icon.classList.toggle('fa-xmark', open);
}

function openMenu() {
  navLinks.classList.add('active');
  setMenuIcon(true);
}

function closeMenu() {
  navLinks.classList.remove('active');
  setMenuIcon(false);
  // collapse any open dropdowns on close
  dropdowns.forEach(d => d.classList.remove('active'));
}

function toggleMenu() {
  if (navLinks.classList.contains('active')) closeMenu();
  else openMenu();
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close button inside the tray
  const trayCloseBtn = navLinks.querySelector('.nav-close');
  if (trayCloseBtn) {
    trayCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMenu();
    });
  }

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!isMobile()) return;
    if (!navLinks.classList.contains('active')) return;
    const target = e.target;
    if (!navLinks.contains(target) && !menuBtn.contains(target)) {
      closeMenu();
    }
  });

  // Close when a link is clicked (navigate) on mobile
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (isMobile()) closeMenu();
    });
  });
}

// Mobile dropdown tap-to-toggle
dropdowns.forEach(dropdown => {
  const parentLink = dropdown.previousElementSibling;
  if (!parentLink) return;
  parentLink.addEventListener('click', (e) => {
    if (isMobile()) {
      e.preventDefault();
      dropdown.classList.toggle('active');
    }
  });
});