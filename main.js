// main.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Set Current Year in Footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Accessible Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu');
    const mobileOverlay = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const openMenu = () => {
        if (!mobileOverlay || !mobileMenuBtn) return;
        mobileOverlay.classList.add('active');
        mobileOverlay.setAttribute('aria-hidden', 'false');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        if (closeMenuBtn) closeMenuBtn.focus();
    };

    const closeMenu = () => {
        if (!mobileOverlay || !mobileMenuBtn) return;
        mobileOverlay.classList.remove('active');
        mobileOverlay.setAttribute('aria-hidden', 'true');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
    mobileLinks.forEach((link) => link.addEventListener('click', closeMenu));

    // 3. Navbar Scroll Styling & Active Link Highlight
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('main section[id], main header[id]');
    const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

    const updateNavOnScroll = () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 40);
        }

        const scrollPosition = window.scrollY + 130;
        let currentId = 'home';

        sections.forEach((section) => {
            if (scrollPosition >= section.offsetTop) {
                currentId = section.id;
            }
        });

        navLinks.forEach((link) => {
            const target = link.getAttribute('href').replace('#', '');
            link.classList.toggle('active', target === currentId);
        });
    };

    window.addEventListener('scroll', updateNavOnScroll, { passive: true });
    updateNavOnScroll();

    // 4. Scroll Reveal Animations (Respects prefers-reduced-motion)
    const animatedElements = document.querySelectorAll('.fade-in-up');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        animatedElements.forEach((el) => el.classList.add('visible'));
    } else {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                root: null,
                rootMargin: '0px 0px -40px 0px',
                threshold: 0.1
            }
        );

        animatedElements.forEach((el) => observer.observe(el));
    }

    // 5. Accessible Shop Gallery Lightbox
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');

    let currentIndex = 0;
    let lastFocusedElement = null;

    const showLightboxImage = (index) => {
        if (!galleryItems.length || !lightboxImg || !lightboxCaption) return;
        currentIndex = (index + galleryItems.length) % galleryItems.length;
        const item = galleryItems[currentIndex];
        const img = item.querySelector('img');
        if (!img) return;

        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = item.dataset.caption || img.alt;
    };

    const openLightbox = (index) => {
        if (!lightbox) return;
        lastFocusedElement = document.activeElement;
        showLightboxImage(index);
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (lightboxClose) lightboxClose.focus();
    };

    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => showLightboxImage(currentIndex - 1));
    }
    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => showLightboxImage(currentIndex + 1));
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    // Keyboard Support for Mobile Menu & Lightbox
    document.addEventListener('keydown', (e) => {
        if (mobileOverlay && mobileOverlay.classList.contains('active') && e.key === 'Escape') {
            closeMenu();
            return;
        }

        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') showLightboxImage(currentIndex - 1);
            if (e.key === 'ArrowRight') showLightboxImage(currentIndex + 1);
        }
    });
});
