// Image Zoom Modal
document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('img-modal');
    const modalImg = document.getElementById('img-modal-content');
    const closeBtn = document.getElementById('img-modal-close');
    document.querySelectorAll('.zoomable').forEach(img => {
        img.addEventListener('click', function () {
            modal.style.display = 'flex';
            modalImg.src = this.src;
            modalImg.alt = this.alt;
        });
    });
    closeBtn.addEventListener('click', function () {
        modal.style.display = 'none';
    });
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            modal.style.display = 'none';
        }
    });
});
// script.js for Faizul Rahman Portfolio

document.addEventListener('DOMContentLoaded', function () {
    // Loader
    const loader = document.getElementById('loader');
    setTimeout(() => loader.style.display = 'none', 900);

    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    // Smooth scroll and active link
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 80;
            if (pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
        // Scroll to top button
        const scrollBtn = document.getElementById('scrollToTop');
        if (window.scrollY > 400) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
    // Scroll to top
    document.getElementById('scrollToTop').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Typing animation
    const typedStrings = [
        'Full Stack Developer',
        'Django Developer',
        'JavaScript Developer'
    ];
    let typedIndex = 0, charIndex = 0, isDeleting = false;
    const typedSpan = document.getElementById('typed');
    function type() {
        const current = typedStrings[typedIndex];
        if (isDeleting) {
            charIndex--;
            typedSpan.textContent = current.substring(0, charIndex);
            if (charIndex === 0) {
                isDeleting = false;
                typedIndex = (typedIndex + 1) % typedStrings.length;
                setTimeout(type, 600);
            } else {
                setTimeout(type, 60);
            }
        } else {
            charIndex++;
            typedSpan.textContent = current.substring(0, charIndex);
            if (charIndex === current.length) {
                isDeleting = true;
                setTimeout(type, 1200);
            } else {
                setTimeout(type, 90);
            }
        }
    }
    type();

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });

    // Animated progress bars
    function animateProgress() {
        document.querySelectorAll('.progress').forEach(bar => {
            const value = bar.getAttribute('data-progress');
            bar.querySelector('::after');
            bar.style.setProperty('--progress', value + '%');
            bar.style.position = 'relative';
            bar.innerHTML = `<div class="progress-inner" style="width:${value}%;background:linear-gradient(90deg, var(--primary), var(--secondary));height:100%;border-radius:5px;"></div>`;
        });
    }
    animateProgress();

    // About read more/collapse
    const aboutText = document.getElementById('about-text');
    const readMoreBtn = document.getElementById('read-more-btn');
    let expanded = false;
    readMoreBtn.addEventListener('click', () => {
        if (!expanded) {
            aboutText.textContent += ' I am always eager to learn and adapt to new technologies, and I thrive in collaborative environments. My problem-solving mindset drives me to tackle challenges and deliver high-quality solutions.';
            readMoreBtn.textContent = 'Show Less';
        } else {
            aboutText.textContent = 'I am passionate about web development and love building modern, scalable applications. With experience in Django, PostgreSQL, and JavaScript, I enjoy solving complex problems and continuously learning new technologies. My goal is to create impactful digital solutions and grow as a Full-Stack Developer.';
            readMoreBtn.textContent = 'Read More';
        }
        expanded = !expanded;
    });

    // Section reveal animations
    const revealElements = document.querySelectorAll('.section');
    const revealOnScroll = () => {
        const trigger = window.innerHeight * 0.85;
        revealElements.forEach(el => {
            const top = el.getBoundingClientRect().top;
            if (top < trigger) {
                el.classList.add('revealed');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = contactForm.name.value.trim();
        const email = contactForm.email.value.trim();
        const phone = contactForm.phone.value.trim();
        const message = contactForm.message.value.trim();
        if (!name || !email || !phone || !message) {
            formMessage.textContent = 'Please fill in all fields.';
            formMessage.style.color = 'var(--accent)';
            return;
        }
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.style.color = 'var(--accent)';
            return;
        }
        if (!/^\d{10,15}$/.test(phone)) {
            formMessage.textContent = 'Please enter a valid phone number.';
            formMessage.style.color = 'var(--accent)';
            return;
        }
        formMessage.textContent = 'Message sent successfully!';
        formMessage.style.color = 'var(--primary)';
        contactForm.reset();
    });

    // Lazy loading images
    document.querySelectorAll('img').forEach(img => {
        img.setAttribute('loading', 'lazy');
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
            document.body.classList.add('user-is-tabbing');
        }
    });
});
