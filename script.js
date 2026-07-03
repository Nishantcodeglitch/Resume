const nav = document.querySelector('#siteNav');
const menuToggle = document.querySelector('#menuToggle');
const mobileDrawer = document.querySelector('#mobileDrawer');
const sections = [...document.querySelectorAll('main section[id]')];
const desktopLinks = [...document.querySelectorAll('.desktop-links a[href^="#"]')];
const drawerLinks = [...document.querySelectorAll('.mobile-drawer a[href^="#"]')];

window.addEventListener('load', () => {
    setTimeout(() => document.querySelector('#loader')?.classList.add('hidden'), 450);
});

function updateNav() {
    nav?.classList.toggle('scrolled', window.scrollY > 20);
    const current = sections.find(section => {
        const top = section.offsetTop - 220;
        return window.scrollY >= top && window.scrollY < top + section.offsetHeight;
    }) || sections[0];
    
    desktopLinks.forEach(link => {
        const isActive = link.getAttribute('href') === `#${current.id}`;
        link.classList.toggle('active', isActive);
    });
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

menuToggle?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

drawerLinks.forEach(link => link.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

document.querySelector('#toTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const form = document.querySelector('#contactForm');
const formError = document.querySelector('#formError');
const formSuccess = document.querySelector('#formSuccess');
const submitBtn = document.querySelector('#submitBtn');
const CONTACT_EMAIL = 'nishant0yadav@proton.me';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    formError.classList.remove('show');
    formSuccess.classList.remove('show');

    if (!name || !email || !message) {
        formError.textContent = 'Please fill in all fields.';
        formError.classList.add('show');
        return;
    }

    if (!emailPattern.test(email)) {
        formError.textContent = 'Please enter a valid email address.';
        formError.classList.add('show');
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Opens the visitor's email client with a pre-filled message addressed to you.
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setTimeout(() => {
        window.location.href = mailtoUrl;
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        formSuccess.classList.add('show');
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
    }, 600);
});