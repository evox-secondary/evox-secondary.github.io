document.addEventListener('DOMContentLoaded', () => {

    // 1. Language Toggle Logic
    const langContainer = document.querySelector('.lang-switch');
    // We use a null check here because the lang-switch is commented out in your HTML
    if (langContainer) {
        const langSpans = langContainer.querySelectorAll('span');
        langContainer.addEventListener('click', () => {
            langSpans.forEach(span => span.classList.toggle('active'));
            const activeLang = langContainer.querySelector('.active').innerText;
            console.log(`Language switched to: ${activeLang}`);
        });
    }

    // 2. Button Hover Effect
    const buttons = document.querySelectorAll('.btn-primary');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            // You can use x and y for ripple effects here
        });
    });

    // 3. Smooth fade-in on load (Optimized for multiple <main> sections)
    // This looks for all direct children of any element with class 'hero'
    const allHeroContent = document.querySelectorAll('.hero > *:not(.gradient-bg)');

    allHeroContent.forEach((el, index) => {
        // Initial state
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

        // Trigger animation with a stagger effect
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 150 * index);
    });

    // 4. Scroll Reveal (Optional but recommended)
    // Since you have multiple 'hero' sections, this reveals content as you scroll
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply observer to service and product cards
    document.querySelectorAll('.service-card, .product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});

const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    // Show button after scrolling 400px (roughly after the first hero)
    if (window.pageYOffset > 400) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});