const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const navPanel = document.querySelector('.nav-panel');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const currentPage = body.dataset.page;

const closeMenu = () => {
    body.classList.remove('menu-open');

    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
    }
};

const openMenu = () => {
    body.classList.add('menu-open');

    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Close navigation menu');
    }
};

navLinks.forEach((link) => {
    const path = link.getAttribute('href') || '';

    if (
        (currentPage === 'home' && path === 'index.html') ||
        (currentPage === 'about' && path.endsWith('about.html')) ||
        (currentPage === 'skills' && path.endsWith('skills.html')) ||
        (currentPage === 'projects' && path.endsWith('potfolio.html')) ||
        (currentPage === 'contact' && path.endsWith('contact.html'))
    ) {
        link.classList.add('is-active');
    }

    link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
            closeMenu();
        }
    });
});

if (menuToggle && navPanel) {
    menuToggle.addEventListener('click', () => {
        const isOpen = body.classList.contains('menu-open');

        if (isOpen) {
            closeMenu();
            return;
        }

        openMenu();
    });

    document.addEventListener('click', (event) => {
        if (!body.classList.contains('menu-open')) {
            return;
        }

        const target = event.target;

        if (!(target instanceof Node)) {
            return;
        }

        if (!navPanel.contains(target) && !menuToggle.contains(target)) {
            closeMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            closeMenu();
        }
    });
}

const contactForm = document.querySelector('[data-contact-form]');

if (contactForm instanceof HTMLFormElement) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const recipient = contactForm.dataset.contactEmail || 'hello@example.com';
        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const message = String(formData.get('message') || '').trim();

        if (!name || !email || !message) {
            return;
        }

        const subject = encodeURIComponent(`Project inquiry from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
}
