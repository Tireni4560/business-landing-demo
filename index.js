// index.js

// Dark mode toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
  const currentTheme = body.getAttribute('data-theme');
  if (currentTheme === 'dark') {
    body.removeAttribute('data-theme');
    themeToggle.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  } else {
    body.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  }
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.setAttribute('data-theme', 'dark');
  themeToggle.textContent = '☀️';
}

// Testimonials slider
const testimonials = [
  {
    text: "\"InnovateCorp transformed our operations completely. Their strategic insights helped us achieve 300% growth in just 18 months.\"",
    author: "Sarah Johnson, CEO of TechFlow"
  },
  {
    text: "\"The automation solutions provided by InnovateCorp saved us countless hours and reduced errors significantly. Highly recommend!\"",
    author: "Michael Chen, Operations Director at ManuCorp"
  },
  {
    text: "\"Their marketing expertise increased our brand visibility exponentially. We've seen a 250% rise in qualified leads.\"",
    author: "Emma Rodriguez, Marketing VP at RetailPlus"
  },
  {
    text: "\"Professional, reliable, and results-driven. InnovateCorp delivered exactly what they promised and more.\"",
    author: "David Kim, Founder of StartupXYZ"
  },
  {
    text: "\"The global expansion strategy they developed opened new markets for us. Our international revenue doubled.\"",
    author: "Lisa Thompson, International Business Manager"
  }
];

let testimonialIndex = 0;
const testimonialDiv = document.getElementById("testimonial");

function showTestimonial(i) {
  testimonialDiv.innerHTML = `
    <blockquote>${testimonials[i].text}</blockquote>
    <cite>- ${testimonials[i].author}</cite>
  `;
}

document.querySelector(".prev").addEventListener("click", () => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  showTestimonial(testimonialIndex);
});

document.querySelector(".next").addEventListener("click", () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  showTestimonial(testimonialIndex);
});

showTestimonial(testimonialIndex);

// Auto-rotate testimonials
setInterval(() => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  showTestimonial(testimonialIndex);
}, 8000);

// Project filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');

    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Filter projects
    projectCards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Scroll reveal animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card').forEach(card => {
  observer.observe(card);
});

// Smooth scroll for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar

    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  });
});

// Contact form validation + modal
const form = document.getElementById("contactForm");
const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close");

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    modal.style.display = "flex";
    modal.setAttribute('aria-hidden', 'false');
    form.reset();
    document.getElementById("formMessage").textContent = "";
  } else {
    document.getElementById("formMessage").textContent = "Please fill all fields.";
  }
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  modal.setAttribute('aria-hidden', 'true');
});

window.addEventListener("click", e => {
  if (e.target == modal) {
    modal.style.display = "none";
    modal.setAttribute('aria-hidden', 'true');
  }
});

// Mobile menu toggle (if needed for very small screens)
const navLinks = document.querySelector('.nav-links');
let menuOpen = false;

function toggleMenu() {
  menuOpen = !menuOpen;
  navLinks.style.display = menuOpen ? 'flex' : 'none';
}

// Add hamburger menu for very small screens if needed
if (window.innerWidth < 768) {
  const hamburger = document.createElement('button');
  hamburger.innerHTML = '☰';
  hamburger.className = 'hamburger';
  hamburger.setAttribute('aria-label', 'Toggle navigation menu');
  document.querySelector('.navbar').appendChild(hamburger);

  hamburger.addEventListener('click', toggleMenu);
}
window.addEventListener("scroll", ()=>{
  sections.forEach(sec=>{
    const rect = sec.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100){
      sec.style.opacity = 1;
      sec.style.transform = "translateY(0)";
    }
  });
});
sections.forEach(sec=>{
  sec.style.opacity = 0;
  sec.style.transform = "translateY(50px)";
  sec.style.transition = "all 0.6s ease-out";
});
