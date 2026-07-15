document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animatedElements = document.querySelectorAll(
        '.animate-fade-up, .animate-slide-right, .animate-slide-left, .animate-scale-in'
    );

    animatedElements.forEach(el => observer.observe(el));

    // Smooth Scrolling for anchor links (if we add internal links later)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Carousel functionality
    const carousel = document.querySelector('.carousel-container-inner');
    if (carousel) {
        let isDown = false;
        let startX;
        let scrollLeft;
        let autoScroll;

        // Initialize scroll position to the end of the first set (middle of the total track)
        // so it can seamlessly scroll to the right (items moving left/right).
        // For items moving to the right, we subtract from scrollLeft.
        // Wait, if it moves to the right, items move to the right, meaning the view moves to the left.
        carousel.scrollLeft = carousel.scrollWidth / 2;

        function startAutoScroll() {
            autoScroll = setInterval(() => {
                carousel.scrollLeft -= 1;
                // If it reaches the very beginning, jump back to the middle
                if (carousel.scrollLeft <= 0) {
                    carousel.scrollLeft = carousel.scrollWidth / 2;
                }
            }, 15); // Adjust speed here
        }

        function stopAutoScroll() {
            clearInterval(autoScroll);
        }

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.style.cursor = 'grabbing';
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
            stopAutoScroll();
        });

        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
            stopAutoScroll();
            startAutoScroll();
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
            stopAutoScroll();
            startAutoScroll();
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2; // Scroll-fast
            carousel.scrollLeft = scrollLeft - walk;
        });

        // Touch events for mobile
        carousel.addEventListener('touchstart', (e) => {
            isDown = true;
            startX = e.touches[0].pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
            stopAutoScroll();
        });
        
        carousel.addEventListener('touchend', () => {
            isDown = false;
            stopAutoScroll();
            startAutoScroll();
        });
        
        carousel.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            const x = e.touches[0].pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });

        startAutoScroll();
    }
});
