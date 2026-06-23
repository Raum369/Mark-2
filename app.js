document.addEventListener('DOMContentLoaded', () => {
    
    // --- Header Scroll Effect ---
    const header = document.getElementById('main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on init

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .btn-mobile-book');

    const toggleMenu = () => {
        const isOpen = mobileNav.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', isOpen);
        
        // Morph menu icon bars
        const bars = menuToggle.querySelectorAll('.bar');
        if (isOpen) {
            bars[0].style.transform = 'rotate(45deg) translate(2px, 0.5px)';
            bars[1].style.transform = 'rotate(-45deg) translate(2px, -0.5px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.transform = 'none';
        }
    };

    menuToggle.addEventListener('click', toggleMenu);
    
    // Close drawer when link clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // --- Accordion FAQ ---
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const headerBtn = item.querySelector('.accordion-header');
        const collapseEl = item.querySelector('.accordion-collapse');
        
        headerBtn.addEventListener('click', () => {
            const isExpanded = headerBtn.getAttribute('aria-expanded') === 'true';
            
            // Close all other items for a clean single-open behavior
            accordionItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherHeader = otherItem.querySelector('.accordion-header');
                    const otherCollapse = otherItem.querySelector('.accordion-collapse');
                    otherHeader.setAttribute('aria-expanded', 'false');
                    otherCollapse.style.maxHeight = '0px';
                }
            });
            
            // Toggle current item
            if (isExpanded) {
                headerBtn.setAttribute('aria-expanded', 'false');
                collapseEl.style.maxHeight = '0px';
            } else {
                headerBtn.setAttribute('aria-expanded', 'true');
                collapseEl.style.maxHeight = `${collapseEl.scrollHeight}px`;
            }
        });
    });

    // --- Contact Form Handling ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('btn-submit');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Visual feedback during submission
        submitBtn.disabled = true;
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Надсилання...';
        formStatus.textContent = '';
        formStatus.className = 'form-status';

        // Retrieve form data
        const nameVal = document.getElementById('form-name').value.trim();
        const phoneVal = document.getElementById('form-phone').value.trim();
        const serviceVal = document.getElementById('form-service').value;

        // Simulate API request to capture booking lead
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            
            if (nameVal && phoneVal && serviceVal) {
                formStatus.textContent = 'Дякуємо! Ваш запит успішно надіслано. Наш адміністратор зв\'яжеться з вами найближчим часом.';
                formStatus.classList.add('success');
                contactForm.reset();
            } else {
                formStatus.textContent = 'Будь ласка, заповніть усі необхідні поля.';
                formStatus.classList.add('error');
            }
        }, 1200);
    });
    
    // --- Smooth Scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                // Offset calculation for the floating header
                const headerHeight = header.offsetHeight + 24;
                const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
