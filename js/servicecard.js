document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.services-carousel');
    const cards = document.querySelectorAll('.service-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dotsContainer = document.querySelector('.carousel-dots');
    
    let currentPosition = 0;
    let cardsPerView = getCardsPerView();
    let cardWidth = cards[0].offsetWidth + 32; // card width + gap
    
    // Determine how many cards to show based on screen width
    function getCardsPerView() {
        if (window.innerWidth < 768) return 1;
        if (window.innerWidth < 992) return 2;
        return 3;
    }
    
    // Initialize the carousel
    function initCarousel() {
        cardsPerView = getCardsPerView();
        cardWidth = cards[0].offsetWidth + 32;
        createDots();
        updateCarousel();
    }
    
    // Create navigation dots
    function createDots() {
        dotsContainer.innerHTML = '';
        const totalDots = Math.ceil(cards.length / cardsPerView);
        
        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentPosition = i;
                updateCarousel();
            });
            dotsContainer.appendChild(dot);
        }
    }
    
    // Update carousel position
    function updateCarousel() {
        const translateX = -currentPosition * cardWidth * cardsPerView;
        carousel.style.transform = `translateX(${translateX}px)`;
        
        // Update active dot
        const dots = document.querySelectorAll('.carousel-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentPosition);
        });
        
        // Disable buttons when at extremes
        prevBtn.disabled = currentPosition === 0;
        nextBtn.disabled = currentPosition >= Math.ceil(cards.length / cardsPerView) - 1;
    }
    
    // Event listeners for navigation buttons
    prevBtn.addEventListener('click', () => {
        if (currentPosition > 0) {
            currentPosition--;
            updateCarousel();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentPosition < Math.ceil(cards.length / cardsPerView) - 1) {
            currentPosition++;
            updateCarousel();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        const newCardsPerView = getCardsPerView();
        if (newCardsPerView !== cardsPerView) {
            currentPosition = 0;
            initCarousel();
        }
    });
    
    // Initialize on page load
    initCarousel();
});