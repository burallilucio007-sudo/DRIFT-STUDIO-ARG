document.addEventListener('DOMContentLoaded', () => {
    console.log('FIRST DRAFT STUDIO: INITIALIZED_OK');

    // Cart Simulation
    const cartCount = document.querySelector('.cart-count');
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    let count = 0;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return;
            count++;
            cartCount.textContent = count;
            
            // Visual feedback
            const originalText = btn.textContent;
            btn.textContent = 'ADDED_OK';
            btn.style.background = 'var(--chocolate)';
            btn.style.color = 'white';
            btn.style.borderColor = 'var(--chocolate)';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = 'transparent';
                btn.style.color = 'var(--charcoal)';
                btn.style.borderColor = 'var(--charcoal)';
            }, 1500);
        });
    });

    // Simple Scroll Header Background
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '1rem 3rem';
            header.style.background = 'rgba(245, 245, 240, 0.98)';
        } else {
            header.style.padding = '1.5rem 3rem';
            header.style.background = 'rgba(245, 245, 240, 0.9)';
        }
    });

    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card, .dna-container, .newsletter-content').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(el);
    });

    // Inject styles for revealed state
    const revealStyle = document.createElement('style');
    revealStyle.innerHTML = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(revealStyle);
});
