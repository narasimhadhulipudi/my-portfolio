// Scroll Arrow Functionality
class ScrollArrow {
    constructor() {
        this.scrollIndicator = document.getElementById('scroll-indicator');
        this.init();
    }

    init() {
        this.bindEvents();
        this.handleScroll();
    }

    bindEvents() {
        if (this.scrollIndicator) {
            this.scrollIndicator.addEventListener('click', () => {
                this.scrollToTop();
            });
        }

        window.addEventListener('scroll', this.throttle(() => {
            this.handleScroll();
        }, 10));
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    handleScroll() {
        if (this.scrollIndicator) {
            if (window.scrollY > 300) {
                this.scrollIndicator.style.opacity = '1';
                this.scrollIndicator.style.visibility = 'visible';
            } else {
                this.scrollIndicator.style.opacity = '0';
                this.scrollIndicator.style.visibility = 'hidden';
            }
        }
    }

    throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

export default ScrollArrow;
