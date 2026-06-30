document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const serviceDropdown = document.querySelector('.nav-services');
    const serviceSummary = serviceDropdown ? serviceDropdown.querySelector('summary') : null;

    const isDesktop = () => window.matchMedia('(min-width: 768px)').matches;

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('hidden');
        });
    }

    if (serviceDropdown && serviceSummary) {
        const openDropdown = () => {
            if (isDesktop()) serviceDropdown.setAttribute('open', '');
        };

        const closeDropdown = () => {
            if (isDesktop()) serviceDropdown.removeAttribute('open');
        };

        serviceDropdown.addEventListener('mouseenter', openDropdown);
        serviceDropdown.addEventListener('mouseleave', closeDropdown);
        serviceDropdown.addEventListener('focusin', openDropdown);
        serviceDropdown.addEventListener('focusout', (event) => {
            if (!serviceDropdown.contains(event.relatedTarget)) closeDropdown();
        });

        serviceSummary.addEventListener('click', (event) => {
            if (isDesktop()) {
                event.preventDefault();
            }
        });
    }

    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');
            tabButtons.forEach(b => b.classList.remove('tab-active'));
            tabButtons.forEach(b => b.classList.add('tab-inactive'));
            btn.classList.add('tab-active');
            btn.classList.remove('tab-inactive');
            tabContents.forEach(content => {
                if (content.id === target) {
                    content.classList.remove('hidden');
                } else {
                    content.classList.add('hidden');
                }
            });
        });
    });

    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert("Thank you! Your message has been received. A member of our team will contact you shortly.");
            form.reset();
        });
    }
});
