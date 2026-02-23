// ===================== NAVBAR SHADOW ON SCROLL =====================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('shadow', window.scrollY > 50);
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const navCollapse = document.getElementById('navMenu');
    if (navCollapse.classList.contains('show')) {
      new bootstrap.Collapse(navCollapse).hide();
    }
  });
});

// ===================== BACK TO TOP BUTTON =====================
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTopBtn.classList.toggle('show', window.scrollY > 400);
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===================== PROJECT FILTER =====================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectItems.forEach(item => {
      if (filter === 'all' || item.getAttribute('data-category') === filter) {
        item.classList.remove('hide');
        item.style.display = '';
      } else {
        item.classList.add('hide');
        setTimeout(() => {
          if (item.classList.contains('hide')) item.style.display = 'none';
        }, 400);
      }
    });
  });
});

// ===================== CONTACT FORM VALIDATION =====================
const contactForm = document.getElementById('contactForm');
const formAlert = document.getElementById('formAlert');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.classList.add('was-validated');
    return;
  }

  formAlert.classList.remove('d-none');
  contactForm.reset();
  contactForm.classList.remove('was-validated');

  setTimeout(() => formAlert.classList.add('d-none'), 4000);
});

// ===================== SCROLL ANIMATIONS =====================
const fadeElements = document.querySelectorAll(
  '#about, #skills, #projects, #contact, .skill-card, .project-card'
);

fadeElements.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

fadeElements.forEach(el => observer.observe(el));

// ===================== SKILL BAR ANIMATION =====================
const progressBars = document.querySelectorAll('.progress-bar');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-skill') + '%';
        bar.style.width = '0%';
        setTimeout(() => {
          bar.style.transition = 'width 1.2s ease';
          bar.style.width = width;
        }, 200);
        skillObserver.unobserve(bar);
      }
    });
  },
  { threshold: 0.5 }
);

progressBars.forEach(bar => skillObserver.observe(bar));

// ===================== TYPING EFFECT (HERO) =====================
const heroSubtext = document.querySelector('#hero p');
const originalText = heroSubtext.textContent;

function typeWriter(element, text, speed = 50) {
  element.textContent = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

window.addEventListener('load', () => {
  setTimeout(() => typeWriter(heroSubtext, originalText, 40), 800);
});
