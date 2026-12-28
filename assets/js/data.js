// Shared site data & inquiry storage for Prime Path Education Foundation Pvt. Ltd.
const PRIME_STORAGE_KEY = 'prime_path_inquiries_v2';

const DEFAULT_INQUIRIES = [
  {
    id: 'INQ-1024',
    name: 'Aarati Sharma',
    phone: '+977-9841234567',
    email: 'aarati.sharma@example.com',
    service: 'Study Abroad',
    destination: 'Australia',
    date: 'Dec 27, 2026',
    status: 'New',
    message: 'Looking for Master of IT options in Sydney for the July 2027 intake.'
  },
  {
    id: 'INQ-1023',
    name: 'Rabin Thapa',
    phone: '+977-9851122334',
    email: 'rabin.thapa@example.com',
    service: 'Visa Assistance',
    destination: 'Canada',
    date: 'Dec 26, 2026',
    status: 'Contacted',
    message: 'Need guidance on SDS visa documentation and SOP review.'
  },
  {
    id: 'INQ-1022',
    name: 'Sushmita Karki',
    phone: '+977-9808765432',
    email: 'sushmita.karki@example.com',
    service: 'Admissions',
    destination: 'United Kingdom',
    date: 'Dec 25, 2026',
    status: 'New',
    message: 'Interested in Bachelor of Business Management in London.'
  },
  {
    id: 'INQ-1021',
    name: 'Bikash Gurung',
    phone: '+977-9812340987',
    email: 'bikash.gurung@example.com',
    service: 'Test Preparation',
    destination: 'USA',
    date: 'Dec 23, 2026',
    status: 'Contacted',
    message: 'Want to enroll in the morning IELTS preparation class.'
  }
];

function getInquiries() {
  try {
    const saved = localStorage.getItem(PRIME_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {}
  return [...DEFAULT_INQUIRIES];
}

function saveInquiries(list) {
  try {
    localStorage.setItem(PRIME_STORAGE_KEY, JSON.stringify(list));
  } catch (e) {}
}

function addInquiry(entry) {
  const list = getInquiries();
  const nextNum = 1025 + list.length;
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const newItem = {
    id: `INQ-${nextNum}`,
    name: entry.name,
    phone: entry.phone,
    email: entry.email,
    service: entry.service,
    destination: entry.destination || 'General',
    date: dateStr,
    status: 'New',
    message: entry.message || ''
  };
  list.unshift(newItem);
  saveInquiries(list);
  return newItem;
}

// Mobile navigation toggle, scroll reveal animations & footer WhatsApp auto-hide
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Apply scroll reveal classes automatically
  const revealTargets = [
    { sel: '.section-head', cls: 'reveal' },
    { sel: '.credentials-strip', cls: 'reveal' },
    { sel: '.split-grid > div:first-child', cls: 'reveal reveal-left' },
    { sel: '.office-frame', cls: 'reveal reveal-right' },
    { sel: '.check-list li', cls: 'reveal reveal-left', stagger: 90 },
    { sel: '.service-card', cls: 'reveal', stagger: 80 },
    { sel: '.dest-card', cls: 'reveal', stagger: 80 },
    { sel: '.testi-card', cls: 'reveal', stagger: 100 },
    { sel: '.detail-card', cls: 'reveal', stagger: 90 },
    { sel: '.cta-strip', cls: 'reveal' }
  ];

  const allAnimated = [];
  revealTargets.forEach(({ sel, cls, stagger }) => {
    document.querySelectorAll(sel).forEach((el, idx) => {
      cls.split(' ').forEach(c => el.classList.add(c));
      if (stagger) {
        el.style.transitionDelay = `${idx * stagger}ms`;
      }
      allAnimated.push(el);
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    allAnimated.forEach(el => observer.observe(el));
  } else {
    allAnimated.forEach(el => el.classList.add('is-visible'));
  }

  // Hide floating WhatsApp icon when footer is visible
  const waBtn = document.querySelector('.whatsapp-float');
  const footer = document.querySelector('.footer');
  if (waBtn && footer && 'IntersectionObserver' in window) {
    const footerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        waBtn.classList.toggle('is-hidden', entry.isIntersecting);
      });
    }, { threshold: 0.05 });
    footerObserver.observe(footer);
  }
});
