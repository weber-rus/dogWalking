function initSlider(containerSelector, prevSelector, nextSelector, cardsPerClick, cardSelector) {
    const container = document.querySelector(containerSelector);
    const prev = document.querySelector(prevSelector);
    const next = document.querySelector(nextSelector);

    if (!container || !prev || !next) return;

    const getStep = () => {
        const card = container.querySelector(cardSelector);
        if (!card) return 0;

        const gap = parseInt(getComputedStyle(container).gap) || 0;
        return (card.offsetWidth + gap) * cardsPerClick;
    };

    next.addEventListener('click', () => {
        container.scrollBy({
            left: getStep(),
            behavior: 'smooth'
        });
    });

    prev.addEventListener('click', () => {
        container.scrollBy({
            left: -getStep(),
            behavior: 'smooth'
        });
    });
}


/**
 * Dots system (универсальный)
 */
function initDots(sectionSelector, containerSelector, dotSelector, cardSelector, activeClass) {
    const section = document.querySelector(sectionSelector);
    if (!section) return;

    const container = section.querySelector(containerSelector);
    const dots = section.querySelectorAll(dotSelector);

    if (!container || !dots.length) return;

    container.addEventListener('scroll', () => {
        const card = container.querySelector(cardSelector);
        if (!card) return;

        const gap = parseInt(getComputedStyle(container).gap) || 0;
        const step = card.offsetWidth + gap;

        const index = Math.round(container.scrollLeft / step);

        dots.forEach(dot => dot.classList.remove(activeClass));

        if (dots[index]) {
            dots[index].classList.add(activeClass);
        }
    });
}


document.addEventListener('DOMContentLoaded', () => {

    // =======================
    // WALKERS
    // =======================
    initSlider(
        '.walkers__cards',
        '.walkers__arrow_left',
        '.walkers__arrow_right',
        3,
        '.walker-card'
    );

    initDots(
        '.walkers',
        '.walkers__cards',
        '.walkers__dot',
        '.walker-card',
        'walkers__dot_active'
    );


    // =======================
    // REVIEW
    // =======================
    initSlider(
        '.review__cards',
        '.review__arrow_left',
        '.review__arrow_right',
        2,
        '.review-card'
    );

    initDots(
        '.review',
        '.review__cards',
        '.review__dot',
        '.review-card',
        'review__dot_active'
    );


    // =======================
    // SERVICES (IMPORTANT FIX)
    // =======================
    initDots(
        '.services',
        '.services__track',   // 🔥 ВАЖНО: теперь track, а не section
        '.services__dot',
        '.services__card',
        'services__dot_active'
    );

});